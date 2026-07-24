function renderDashboard(){
  console.log('Renderizando dashboard');
}

function renderPerfil(){
  const u=state.currentUser;
  if(u){
    console.log('Usuario:', u.nombre);
  }
}