// js/login.js
document.addEventListener('DOMContentLoaded', () => {
  if(!document.getElementById('formLogin')) return;

  // crear cuenta demo si no existe (opcional)
  if(!localStorage.getItem('sgcr_users')){
    const demo = [{ email: 'admin@sgcr.com', password: 'admin123', nombre: 'Administrador' }];
    localStorage.setItem('sgcr_users', JSON.stringify(demo));
  }

  document.getElementById('formLogin').addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('loginCorreo').value.trim();
    const pass = document.getElementById('loginClave').value.trim();
    const users = JSON.parse(localStorage.getItem('sgcr_users') || '[]');

    const u = users.find(x => x.email === email && x.password === pass);
    if(u){
      iniciarSesion({ email: u.email, nombre: u.nombre || u.email });
      window.location.href = 'index.html';
    } else {
      alert('Credenciales inválidas. Usa admin@sgcr.com / admin123');
    }
  });
});
