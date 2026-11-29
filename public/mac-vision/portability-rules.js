(function(root){
 'use strict';
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
 const isConvergent=value=>/^(?:movel\s+)?convergente(?:\s|$)/.test(normalize(value).replace(/^[^a-z]+/,'').replace(/[_-]+/g,' ').replace(/\s+/g,' '));
 const eligible=sale=>sale?.kind==='mobile'&&[sale.meta?.catalogProduct,sale.label].some(isConvergent);
 const value=sale=>eligible(sale)&&typeof sale.meta?.mobilePortability==='boolean'?sale.meta.mobilePortability:null;
 function count(sales){
  const seen=new Set();let total=0;
  for(const sale of sales||[]){if(!sale?.id||seen.has(sale.id))continue;seen.add(sale.id);if(value(sale)===true)total++;}
  return total;
 }
 root.macPortabilityRules={eligible,value,count};
})(globalThis);