document.addEventListener("DOMContentLoaded", () => {
    
    const formUsuario = document.getElementById("formUsuario")
    const formCooperativa = document.getElementById("formCooperativa")

    // Cadastro do usuário e JSON no console
    if (formUsuario) {
        formUsuario.addEventListener("submit", (event) => {
            event.preventDefault()
            console.log("Cadastro de usuário enviado!")
            
            const userData = Object.fromEntries(new FormData(formUsuario))
            console.log("JSON enviado:", userData)

            window.location.href = "dashboard_trabalhador.html"
        });
    }

    // Cadastro da cooperativa e JSON no console
    if (formCooperativa) {
        formCooperativa.addEventListener("submit", (event) => {
            event.preventDefault()
            console.log("Cadastro de cooperativa enviado!")
            
            const coopData = Object.fromEntries(new FormData(formCooperativa))
            console.log("JSON enviado:", coopData)

            window.location.href = "dashboard_cooperativo.html"
        });
    }

});
