(function(){
const keys=["gaming-race-best","gaming-race-car","gaming-race-owned","gaming-shared-points","gaming-points-earned","gaming-points-spent","gaming-sphere-duration","gaming-perk-expirations","gaming-purchased-perks","gaming-language","gaming-theme","gaming-font","gaming-best","gaming-clicker-score","gaming-engine-time-v2","gaming-background-effect","gaming-clicker-power","gaming-clicker-level","gaming-click-total","gaming-coins","gaming-sphere-color","gaming-unlocked-colors","gaming-background"];
const fileInput=document.getElementById('gameSaveFile');
const numericKeys=new Set(keys.filter(k=>/gaming-(race-best|race-car|best|coins|shared-points|points-earned|points-spent|sphere-duration|clicker-score|clicker-power|clicker-level|click-total|engine-time-v2)$/.test(k)));
function valid(k,v){
 if(typeof v!=='string'||v.length>100000)return false;
 if(numericKeys.has(k))return /^\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(Number(v))&&Number(v)<=Number.MAX_SAFE_INTEGER;
 if(k==='gaming-race-owned'){const x=JSON.parse(v);return Array.isArray(x)&&x.every(n=>Number.isInteger(n)&&n>=0&&n<5);}
 if(k==='gaming-perk-expirations'){const x=JSON.parse(v);return x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.values(x).every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0);}
 if(k==='gaming-purchased-perks'||k==='gaming-unlocked-colors'){const x=JSON.parse(v);return Array.isArray(x)&&x.every(n=>typeof n==='string');}
 const choices={'gaming-theme':['dark','light','blue','green','rainbow'],'gaming-font':['system','arial','georgia','mono'],'gaming-language':['ru','en','uk'],'gaming-background-effect':['none','emojis','christmas','halloween','rainbow']};
 return choices[k]?choices[k].includes(v):/^[a-zA-Z0-9_-]{1,60}$/.test(v);
}
document.getElementById('exportGameSave').addEventListener('click',()=>{
 try{const data={};for(const k of keys){const v=localStorage.getItem(k);if(v!==null)data[k]=v;}
 const blob=new Blob([JSON.stringify({format:'GAME-save',version:1,createdAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='GAME-save-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch(e){alert('Не удалось скачать сохранения.');}
});
document.getElementById('importGameSave').addEventListener('click',()=>fileInput.click());
fileInput.addEventListener('change',async()=>{
 const file=fileInput.files[0];fileInput.value='';if(!file)return;
 try{if(file.size>1000000)throw Error('size');const save=JSON.parse(await file.text());
 if(save.format!=='GAME-save'||save.version!==1||!save.data||typeof save.data!=='object'||Array.isArray(save.data))throw Error('format');
 const entries=Object.entries(save.data);if(!entries.length||entries.some(([k,v])=>!keys.includes(k)||!valid(k,v)))throw Error('invalid');
 if(!confirm('Восстановить сохранения? Текущий прогресс и настройки будут заменены.'))return;
 const previous=keys.map(k=>[k,localStorage.getItem(k)]);
 try{for(const k of keys)localStorage.removeItem(k);for(const [k,v] of entries)localStorage.setItem(k,v);}catch(e){for(const [k,v] of previous){if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}throw e;}
 location.reload();
 }catch(e){alert('Не удалось восстановить сохранения. Проверь файл GAME-save.json.');}
});
})();
