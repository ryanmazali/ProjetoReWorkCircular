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

