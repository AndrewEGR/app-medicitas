function renderCal(){
  const y=state.calYear, mo=state.calMonth;
  const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  console.log(`Calendario: ${months[mo]} ${y}`);
}

function calNav(d){ 
  state.calMonth+=d; 
  if(state.calMonth<0){state.calMonth=11;state.calYear--;}
  if(state.calMonth>11){state.calMonth=0;state.calYear++;} 
  renderCal(); 
}