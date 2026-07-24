const DB = {
  async get(key){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):null; }catch(e){ return null; } },
  async set(key,val){ try{ localStorage.setItem(key,JSON.stringify(val)); }catch(e){} },
};

const SEED = {
  usuarios:[
    {id:'u1',nombre:'Admin',apellidos:'MediCitas',email:'admin@medicitas.com',pass:'Admin123',rol:'admin',tel:'',creado:new Date('2026-01-01').toISOString()}
  ],
  medicos:[
    {id:'m1',nombre:'Jorge',apellidos:'Ramírez Castro',especialidad:'Cardiología',cedula:'7654321',tel:'+52 555 111 2222',email:'jorge.ramirez@medicitas.com',exp:12,rating:4.9,color:'var(--av1)'},
    {id:'m2',nombre:'Paola',apellidos:'Moreno Díaz',especialidad:'Neurología',cedula:'1234567',tel:'+52 555 222 3333',email:'paola.moreno@medicitas.com',exp:8,rating:4.6,color:'var(--av2)'},
    {id:'m3',nombre:'Carlos',apellidos:'López Herrera',especialidad:'Pediatría',cedula:'9876543',tel:'+52 555 333 4444',email:'carlos.lopez@medicitas.com',exp:15,rating:4.8,color:'var(--av3)'},
  ],
  pacientes:[
    {id:'p1',nombre:'Laura',apellidos:'Sánchez Pérez',dob:'1988-05-12',tel:'+52 555 100 2000',email:'laura.sanchez@mail.com',curp:'SAPL880512MDFNRR04',color:'var(--av5)'},
    {id:'p2',nombre:'Carlos',apellidos:'Mendoza Torres',dob:'1975-09-23',tel:'+52 555 200 3000',email:'carlos.mendoza@mail.com',curp:'METC750923HDFNRR02',color:'var(--av3)'},
  ],
  citas:[],
  recetas:[]
};

let state = {
  currentUser: null,
  usuarios: [],
  medicos: [],
  pacientes: [],
  citas: [],
  recetas: [],
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth(),
  selectedDoctor: null,
  selectedSlot: null,
};

const COLORS = ['var(--av1)','var(--av2)','var(--av3)','var(--av4)','var(--av5)','var(--av6)','var(--av7)','var(--av8)'];