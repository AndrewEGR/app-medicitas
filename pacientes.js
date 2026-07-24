function renderPacientes(){
  console.log('Renderizando pacientes');
}

function openModalPaciente(){
  openModal('modal-paciente');
}

function editPaciente(id){
  console.log('Editando paciente:', id);
}

async function savePaciente(){
  toast('Paciente registrado','success');
}