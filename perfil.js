function renderPerfil(){
  const u=state.currentUser;
  if(!u) return;
  console.log('Perfil de:', u.nombre);
}