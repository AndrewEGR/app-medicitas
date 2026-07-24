function pillClass(s){
  return s==='Confirmada'?'p-green':s==='En espera'?'p-yellow':s==='Completada'?'p-blue':s==='Cancelada'?'p-red':'p-gray';
}
function todayISO(){ return new Date().toISOString().split('T')[0]; }
function hoyStr(){
  return new Date().toLocaleDateString('es-MX',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}
function formatDate(d){
  if(!d) return '—';
  const [y,m,day]=d.split('-');
  const months=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  return `${parseInt(day)} ${months[parseInt(m)-1]} ${y}`;
}
function showError(id,msg){ const el=document.getElementById(id); if(el){ el.textContent=msg; el.classList.remove('hide'); } }
function clearErrors(ids){ ids.forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.add('hide'); }); }

let toastTimer={};
function toast(msg,type='info'){
  const container=document.getElementById('toast');
  const el=document.createElement('div');
  el.className=`toast-item ${type}`;
  el.textContent=msg;
  container.appendChild(el);
  setTimeout(()=>el.remove(),3000);
}