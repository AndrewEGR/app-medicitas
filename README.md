# MediCitas - Sistema de Gestión Médica

Aplicación web completa para la gestión de citas médicas, pacientes, médicos y medicamentos.

## ✨ Características

- 📅 **Agendar Citas**: Sistema intuitivo para agendar citas médicas
- 👥 **Gestión de Pacientes**: Registro y seguimiento de pacientes
- 👨‍⚕️ **Directorio Médico**: Gestión de médicos y especialidades
- 💊 **Registro de Medicinas**: Administración de recetas y medicamentos
- 📊 **Dashboard**: Visualización de estadísticas en tiempo real
- 🔐 **Autenticación**: Sistema de login con roles diferenciados
- 🎨 **Modo Daltonismo**: Paleta de colores accesible

## 👤 Roles de Usuario

- **Admin**: Acceso completo al sistema
- **Doctor**: Gestión de citas y recetas
- **Recepcionista**: Administración de citas y pacientes
- **Paciente**: Ver citas y medicinas propias

## 🛠️ Tecnología

- HTML5
- CSS3 (Variables CSS, Grid, Flexbox)
- JavaScript Vanilla (ES6+)
- LocalStorage para persistencia de datos

## 📦 Instalación

1. Clona el repositorio
```bash
git clone https://github.com/AndrewEGR/app-medicitas.git
```

2. Abre `index.html` en tu navegador
3. No requiere servidor, todo funciona localmente

## 🔑 Credenciales por Defecto

- **Usuario:** admin@medicitas.com
- **Contraseña:** Admin123

## 📁 Estructura de Archivos

```
app-medicitas/
├── index.html          # Estructura principal
├── estilos.css         # Estilos y temas
├── datos.js            # Datos y estado
├── autenticacion.js    # Gestión de usuarios
├── panel.js            # Dashboard
├── agendar.js          # Sistema de agendamiento
├── citas.js            # Gestión de citas
├── pacientes.js        # Gestión de pacientes
├── medicos.js          # Gestión de médicos
├── medicinas.js        # Gestión de recetas
├── usuarios.js         # Gestión de usuarios
├── perfil.js           # Perfil de usuario
├── navegacion.js       # Navegación y modales
├── utilidades.js       # Funciones auxiliares
└── README.md           # Este archivo
```

## 💾 Almacenamiento de Datos

- Los datos se almacenan en el localStorage del navegador
- No se requiere conexión a internet
- Los datos persisten entre sesiones
- Limpiar el localStorage elimina todos los datos

## 🚀 Desarrollo Futuro

- [ ] Backend con base de datos
- [ ] API REST
- [ ] Notificaciones por email
- [ ] Soporte móvil mejorado
- [ ] Exportar reportes
- [ ] Integracion con calendario

## 📝 Licencia

MIT - Libre para usar y modificar

---

**Creado por:** AndrewEGR  
**Estado:** En desarrollo  
**Última actualización:** 2026
