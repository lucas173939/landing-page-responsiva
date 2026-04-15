const menuButton = document.querySelector('.menu-button')
const navLinks = document.querySelector('.nav-links')
const contactForm = document.querySelector('.contact-form')

menuButton?.addEventListener('click', () => {
  navLinks?.classList.toggle('open')
})

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault()
  alert('Mensagem enviada com sucesso! Este é um formulário de demonstração.')
  contactForm.reset()
})
