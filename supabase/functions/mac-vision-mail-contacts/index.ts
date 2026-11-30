import { createClient } from "npm:@supabase/supabase-js@2.49.4";
const ORIGIN="https://mac-vision.github.io";
const cors={"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Headers":"apikey, authorization, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const out=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:cors});
const active=(u:any)=>u&&u.active!==false&&u.adminOnly!==true&&u.isAreaMaster!==true&&u.role==="colaborador"&&typeof u.id==="string"&&/^[a-f0-9]{24}$/i.test(u.id)&&typeof u.name==="string"&&u.name.trim().length>0&&typeof u.hash==="string"&&/^[a-f0-9]{64}$/i.test(u.hash)&&typeof u.salt==="string"&&/^(?:[a-f0-9]{2}){8,64}$/i.test(u.salt);
const registryKey="rc-clean-install-20261110-registry-v2";
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(req.method!=="POST")return out(405,{error:"Método inválido."});
 if(req.headers.get("origin")!==ORIGIN)return out(403,{error:"Origem inválida."});
 const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
 if(!token)return out(401,{error:"Sessão Cloud necessária."});
 const url=Deno.env.get("SUPABASE_URL"),secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),anon=Deno.env.get("SUPABASE_ANON_KEY");
 if(!url||!secret||!anon)return out(503,{error:"Serviço de contactos indisponível."});
 const auth={persistSession:false,autoRefreshToken:false,detectSessionInUrl:false};
 const service=createClient(url,secret,{auth});
 const caller=createClient(url,anon,{auth,global:{headers:{Authorization:"Bearer "+token}}});
 try{
  const verified=await caller.auth.getUser(token);
  if(verified.error||!verified.data.user)return out(401,{error:"Sessão expirada."});
  const me=verified.data.user.id;
  // The existing mailbox RPC authorizes the sender before any privileged work.
  const gate=await caller.rpc("mac_vision_mail",{p_action:"list",p_args:{}});
  if(gate.error)return out(403,{error:"Conta sem acesso ao MAC Mail. Termina a sessão e volta a entrar."});
  const profile=await service.from("mac_vision_profiles").select("role,app_user_id").eq("user_id",me).maybeSingle();
  if(profile.error||!profile.data?.app_user_id)return out(403,{error:"Conta sem ligação válida ao MAC Mail."});
  const p=profile.data;
  if(!["admin","gestor","colaborador"].includes(p.role))return out(403,{error:"Perfil sem acesso."});
  async function registry(){
   const r=await service.from("mac_vision_docs").select("data").eq("key",registryKey).maybeSingle();
   if(r.error||!Array.isArray(r.data?.data))throw Error("registry");
   return r.data.data as any[];
  }
  const shops=await registry();
  const grants=await service.from("mac_vision_shop_access").select("shop_id").eq("user_id",me);
  if(grants.error)throw Error("grants");
  const granted=new Set((grants.data||[]).map(g=>g.shop_id));
  const callerIn=(shop:any)=>Array.isArray(shop.users)&&shop.users.some((u:any)=>u?.id===p.app_user_id&&u.active!==false&&(p.role==="admin"?u.role==="gestor"&&u.isAreaMaster===true:u.role===p.role&&u.adminOnly!==true));
  const scope=new Set(shops.filter(st=>callerIn(st)&&(p.role==="admin"||granted.has(st.id))).map(st=>st.id));
  if(!scope.size)return out(403,{error:"Conta sem lojas autorizadas."});
  // Same recipient policy as mail_allowed: collaborators of shared stores, or all for admin.
  // Never create another administrator, remap a profile by name, or revive removed users.
  const candidates=new Map<string,{name:string,shops:Set<string>}>();
  for(const st of shops){if(typeof st.id!=="string"||!Array.isArray(st.users))continue;
   for(const u of st.users){if(!active(u)||u.id===p.app_user_id)continue;
    let item=candidates.get(u.id);if(!item){item={name:u.name,shops:new Set()};candidates.set(u.id,item);}item.shops.add(st.id);
   }
  }
  const eligible=[...candidates].filter(([,v])=>p.role==="admin"||[...v.shops].some(id=>scope.has(id)));
  const existing=new Set<string>();
  for(let i=0;i<eligible.length;i+=100){
   const ids=eligible.slice(i,i+100).map(([id])=>id);
   const result=await service.from("mac_vision_profiles").select("app_user_id").eq("role","colaborador").in("app_user_id",ids);
   if(result.error)throw Error("profiles");
   for(const x of result.data||[])existing.add(x.app_user_id);
  }
  const missing=eligible.filter(([id])=>!existing.has(id));
  let failed=0;
  async function provision(appId:string){
   let madeId:string|undefined;
   try{
    // Re-check the current registry before provisioning; the existing login uses these same IDs.
    const current=await registry();
    const assignments=current.filter(st=>typeof st.id==="string"&&Array.isArray(st.users)&&st.users.some((u:any)=>active(u)&&u.id===appId));
    if(!assignments.length||!(p.role==="admin"?current.some(callerIn):assignments.some(st=>granted.has(st.id)&&callerIn(st))))return;
    const user=assignments.flatMap(st=>st.users).find((u:any)=>active(u)&&u.id===appId);
    const already=await service.from("mac_vision_profiles").select("user_id").eq("app_user_id",appId).eq("role","colaborador").maybeSingle();
    if(already.error)throw Error("profile");
    if(already.data)return;
    const made=await service.auth.admin.createUser({email:crypto.randomUUID()+"@macvision.invalid",password:crypto.randomUUID()+crypto.randomUUID(),email_confirm:true,app_metadata:{mac_vision_managed:true}});
    if(made.error||!made.data.user?.id)throw Error("auth");
    madeId=made.data.user.id;
    const inserted=await service.from("mac_vision_profiles").insert({user_id:madeId,display_name:user.name,role:"colaborador",app_user_id:appId});
    if(inserted.error){
     if(inserted.error.code==="23505"){
      await service.auth.admin.deleteUser(madeId);madeId=undefined;return;
     }
     throw Error("profile");
    }
    const latest=await registry();
    const assigned=latest.filter(st=>typeof st.id==="string"&&Array.isArray(st.users)&&st.users.some((u:any)=>active(u)&&u.id===appId));
    if(!assigned.length||!(p.role==="admin"?latest.some(callerIn):assigned.some(st=>granted.has(st.id)&&callerIn(st))))throw Error("changed");
    const saved=await service.from("mac_vision_shop_access").upsert(assigned.map(st=>({user_id:madeId,shop_id:st.id,can_write:true})),{onConflict:"user_id,shop_id",ignoreDuplicates:true});
    if(saved.error)throw Error("access");
    madeId=undefined;
   }catch(_){failed++;if(madeId){try{await service.auth.admin.deleteUser(madeId);}catch{}}}
  }
  // Limit concurrent requests; accounts already initialized are never recreated.
  for(let i=0;i<missing.length;i+=3)await Promise.all(missing.slice(i,i+3).map(([id])=>provision(id)));
  const result=await caller.rpc("mac_vision_mail",{p_action:"list",p_args:{}});
  if(result.error)return out(403,{error:"Não foi possível confirmar os destinatários autorizados."});
  return out(200,{contacts:Array.isArray(result.data?.contacts)?result.data.contacts:[],pending:failed});
 }catch(_){return out(503,{error:"Não foi possível carregar os destinatários. Tenta novamente."});}
});
