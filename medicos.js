function renderMedicos(){
  console.log('Renderizando médicos');
}

function openModalMedico(){
  openModal('modal-medico');
}

function editMedico(id){
  console.log('Editando médico:', id);
}

async function saveMedico(){
  toast('Médico registrado','success');
}