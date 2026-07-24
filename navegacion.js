async function boot(){
  const [u,m,p,c,r] = await Promise.all([
    DB.get('mc:usuarios'), DB.get('mc:medicos'),
    DB.get('mc:pacientes'), DB.get('mc:citas'), DB.get('mc:recetas')
  ]);
  state.usuarios  = u || SEED.usuarios;
  state.medicos   = m || SEED.medicos;
  state.pacientes = p || SEED.pacientes;
  state.citas     = c || SEED.citas;
  state.recetas   = r || SEED.recetas;
  if(!u) await DB.set('mc:usuarios',state.usuarios);
  if(!m) await DB.set('mc:medicos',state.medicos);
  if(!p) await DB.set('mc:pacientes',state.pacientes);
  if(!c) await DB.set('mc:citas',state.citas);
  if(!r) await DB.set('mc:recetas',state.recetas);
}

function showPage(id){
  console.log('Showing page:', id);
}

function navTo(id){
  console.log('Navigating to:', id);
}

function updateBadges(){ }

function openModal(id){ document.getElementById(id)?.classList.remove('hide'); }
function closeModal(id){ document.getElementById(id)?.classList.add('hide'); }

async function toggleDaltonismo(){
  const activo = document.documentElement.classList.toggle('modo-daltonico');
  await DB.set('mc:daltonismo', activo);
  toast(activo ? 'Modo daltonismo activado' : 'Modo daltonismo desactivado', 'info');
}