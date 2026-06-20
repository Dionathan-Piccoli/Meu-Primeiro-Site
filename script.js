
function mostrarInfo(aba) {

    var form = document.getElementById("meuFormulario");
    if (form) {
        form.style.display = "none";
    }

    if (aba === 'contato' && form) {
        form.style.display = "block";
    }
}

function mostrarToast(mensagem, tipo) {
    var container = document.getElementById("toast-container");
    
    if (!container) {
        console.error("Erro: Você esqueceu de colocar <div id='toast-container'></div> no seu HTML!");
        return;
    }

    var toast = document.createElement("div");
    toast.classList.add("toast", tipo);
    toast.textContent = mensagem;
    
    container.appendChild(toast);
    
    setTimeout(function() {
        toast.remove();
    }, 4000);
}

var formulario = document.getElementById("meuFormulario");

if (formulario) {
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault(); 

        var nome = document.getElementById("campoNome").value.trim();
        var email = document.getElementById("campoEmail").value.trim();
        var mensagem = document.getElementById("campoMensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {
            mostrarToast("Todos os campos precisam ser preenchidos!", "erro");
            return;
        }

        var filtroEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!filtroEmail.test(email)) {
            mostrarToast("Insira um e-mail válido!", "erro");
            return;
        }

        mostrarToast("Formulário enviado com sucesso!", "sucesso");
        formulario.reset(); 
    });
}

var botaoTema = document.getElementById("botao-tema");

if (botaoTema) {
    botaoTema.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        
        if (document.body.classList.contains("dark-mode")) {
            botaoTema.textContent = "Modo Claro ☀️";
        } else {
            botaoTema.textContent = "Modo Escuro 🌙";
        }
    });
}