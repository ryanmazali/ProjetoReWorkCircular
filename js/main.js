document.addEventListener('DOMContentLoaded', () => {
    const btnMenu = document.getElementById('btn-menu')
    const menu = document.getElementById('menu-principal')

    
    btnMenu.addEventListener('click', () => {
        menu.classList.toggle('ativo')
        const menuEstaAberto = menu.classList.contains('ativo')
    
        btnMenu.setAttribute('aria-expanded', menuEstaAberto)

        if (menuEstaAberto) {
            btnMenu.setAttribute('aria-label', 'Fechar Menu')
            btnMenu.innerHTML = '&times;'
        } else {
            btnMenu.setAttribute('aria-label', 'Abrir Menu')
            btnMenu.innerHTML = '&#9776;'
        }
    })
})



// FAQ SIMPLES
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  // Garante que todas as respostas comecem escondidas
  answer.style.display = "none";

  
  question.addEventListener("click", () => {
    const isOpen = answer.style.display === "block";
    
    faqItems.forEach(i => i.querySelector(".faq-answer").style.display = "none");
    
    answer.style.display = isOpen ? "none" : "block";
  })
})
