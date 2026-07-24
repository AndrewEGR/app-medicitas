function renderCitas(){
  console.log('Renderizando citas');
}

function openCitaDetail(id){
  console.log('Abriendo cita:', id);
}

async function cambiarStatusCita(id,status){
  toast(`Cita marcada como ${status}`,'success');
}