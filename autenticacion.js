async function doLogin(){
  const email = document.getElementById('login-email')?.value.trim().toLowerCase();
  const pass  = document.getElementById('login-pass')?.value;
  if(!email||!pass) return;
  const user = state.usuarios.find(u=>u.email.toLowerCase()===email && u.pass===pass);
  if(user){
    state.currentUser = user;
    await DB.set('mc:session', user.id);
    toast('Sesión iniciada','success');
  }
}

async function doRegister(){
  toast('Función de registro disponible','info');
}

async function doLogout(){
  await DB.set('mc:session',null);
  state.currentUser=null;
  toast('Sesión cerrada','info');
}

function enterApp(){
  showPage('page-app');
  toast('Bienvenido a MediCitas','success');
}

function rolLabel(r){ return r==='admin'?'Administrador':r==='doctor'?'Médico':r==='recepcion'?'Recepcionista':r==='paciente'?'Paciente':'Usuario'; }

function isPaciente(){ return state.currentUser && state.currentUser.rol==='paciente'; }

function myPaciente(){
  if(!isPaciente()) return null;
  return state.pacientes.find(p=>(p.email||'').toLowerCase()===(state.currentUser.email||'').toLowerCase())||null;
}