console.log("Agenda Digital iniciada!");

// CONTADOR

function atualizarContador(){

    const totalTarefas =
        document.querySelectorAll("#listaTarefas li").length;

    const tarefasConcluidas =
        document.querySelectorAll("#listaTarefas li.concluida").length;

    document.getElementById("contadorTotal").textContent =
        totalTarefas;

    document.getElementById("contadorConcluidas").textContent =
        tarefasConcluidas;
}

// ADICIONAR TAREFA

function adicionarTarefa(){

    let inputTarefa =
        document.getElementById("tarefa");

    let tarefa =
        inputTarefa.value.trim();

    if(tarefa === ""){
        alert("Digite uma tarefa!");
        return;
    }

    let lista =
        document.getElementById("listaTarefas");

    let item =
        document.createElement("li");

    item.textContent = tarefa;

    item.onclick = function(){

        this.classList.toggle("concluida");

        atualizarContador();
    };

    lista.appendChild(item);

    inputTarefa.value = "";

    inputTarefa.focus();

    atualizarContador();
}

// ENTER

document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("tarefa")
    .addEventListener("keypress", function(e){

        if(e.key === "Enter"){
            adicionarTarefa();
        }

    });

});

// TROCA DE TELAS

function mostrarTela(tela){

    let telas =
        document.querySelectorAll(".tela");

    telas.forEach(function(item){
        item.classList.remove("ativa");
    });

    document
        .getElementById(tela)
        .classList.add("ativa");
}

// ALTERAR TEMA

function alterarTema(){

    let escolha =
        document.getElementById("tema").value;

    if(escolha === "escuro"){

        document.body.classList.add("escuro");

        localStorage.setItem(
            "tema",
            "escuro"
        );

    }else{

        document.body.classList.remove("escuro");

        localStorage.setItem(
            "tema",
            "claro"
        );
    }
}

// CARREGAR TEMA

window.onload = function(){

    let temaSalvo =
        localStorage.getItem("tema");

    if(temaSalvo === "escuro"){

        document.body.classList.add("escuro");

        document.getElementById("tema").value =
            "escuro";
    }

};console.log("Agenda Digital iniciada!");

// CONTADOR

function atualizarContador(){

    const totalTarefas =
        document.querySelectorAll("#listaTarefas li").length;

    const tarefasConcluidas =
        document.querySelectorAll("#listaTarefas li.concluida").length;

    document.getElementById("contadorTotal").textContent =
        totalTarefas;

    document.getElementById("contadorConcluidas").textContent =
        tarefasConcluidas;
}

// ADICIONAR TAREFA

function adicionarTarefa(){

    let inputTarefa =
        document.getElementById("tarefa");

    let tarefa =
        inputTarefa.value.trim();

    if(tarefa === ""){
        alert("Digite uma tarefa!");
        return;
    }

    let lista =
        document.getElementById("listaTarefas");

    let item =
        document.createElement("li");

    item.textContent = tarefa;

    item.onclick = function(){

        this.classList.toggle("concluida");

        atualizarContador();
    };

    lista.appendChild(item);

    inputTarefa.value = "";

    inputTarefa.focus();

    atualizarContador();
}

// ENTER

document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("tarefa")
    .addEventListener("keypress", function(e){

        if(e.key === "Enter"){
            adicionarTarefa();
        }

    });

});

// TROCA DE TELAS

function mostrarTela(tela){

    let telas =
        document.querySelectorAll(".tela");

    telas.forEach(function(item){
        item.classList.remove("ativa");
    });

    document
        .getElementById(tela)
        .classList.add("ativa");
}

// ALTERAR TEMA

function alterarTema(){

    let escolha =
        document.getElementById("tema").value;

    if(escolha === "escuro"){

        document.body.classList.add("escuro");

        localStorage.setItem(
            "tema",
            "escuro"
        );

    }else{

        document.body.classList.remove("escuro");

        localStorage.setItem(
            "tema",
            "claro"
        );
    }
}

// CARREGAR TEMA

window.onload = function(){

    let temaSalvo =
        localStorage.getItem("tema");

    if(temaSalvo === "escuro"){

        document.body.classList.add("escuro");

        document.getElementById("tema").value =
            "escuro";
    }

};