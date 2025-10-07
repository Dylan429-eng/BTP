// Simple interactions: mobile nav and contact form demo
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle && navToggle.addEventListener('click', ()=>{
  nav.classList.toggle('show');
});

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value || 'Client';
  const email = document.getElementById('email').value || '';
  const message = document.getElementById('message').value || '';
  
  // Construire le message WhatsApp
  const text = `Bonjour FRERE REUNIS BTP,%0AJe suis ${name}.%0AEmail: ${email}%0A${message}`;
  
  // Lien WhatsApp avec le numéro Cameroun (+237)
  const phone = '237656592338';
  const whatsappURL = `https://wa.me/${phone}?text=${text}`;
  
  // Ouvrir la conversation dans une nouvelle fenêtre
  window.open(whatsappURL, '_blank');
  return false;
}