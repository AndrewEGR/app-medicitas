function initBooking(){
  state.selectedDoctor=null; 
  state.selectedSlot=null;
}

function renderDoctors(){
  console.log('Renderizando médicos');
}

function selectDoc(id){
  state.selectedDoctor=id;
}

const ALL_SLOTS=['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];

function renderSlots(){
  console.log('Renderizando slots');
}

function selectSlot(h){
  state.selectedSlot=h;
}

async function agendarCita(){
  toast('Función de agendamiento disponible','info');
}