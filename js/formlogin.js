document.addEventListener("DOMContentLoaded", () => {
    
    const formUsuario = document.getElementById("formUsuario");
    const formCooperativa = document.getElementById("formCooperativa");

    // Cadastro do usuário
    if (formUsuario) {
        formUsuario.addEventListener("submit", (event) => {
            event.preventDefault();
            console.log("Cadastro de usuário enviado!");
            
            // Coletando dados só para debug
            const userData = Object.fromEntries(new FormData(formUsuario));
            console.log("JSON enviado:", userData);

            window.location.href = "dashboard_trabalhador.html";
        });
    }

    // Cadastro da cooperativa
    if (formCooperativa) {
        formCooperativa.addEventListener("submit", (event) => {
            event.preventDefault();
            console.log("Cadastro de cooperativa enviado!");
            
            const coopData = Object.fromEntries(new FormData(formCooperativa));
            console.log("JSON enviado:", coopData);

            window.location.href = "dashboard_cooperativo.html";
        });
    }

});
