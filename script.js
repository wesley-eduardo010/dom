// === SELETORES GLOBAIS ===
const titulo = document.querySelector('#titulo-principal');
const inputLog = document.querySelector('#input-log');
const btnAddLog = document.querySelector('#btn-add-log');
const listaLogs = document.querySelector('#lista-logs');

// --- 🟢 NÍVEL FÁCIL ---

// EX 1: Mudar Título
titulo.addEventListener('mouseover', () => titulo.textContent = "wesley");
titulo.addEventListener('mouseout', () => titulo.textContent = "Explorador de DOM 2.0");

// EX 2: Cor de Alerta no Input
inputLog.addEventListener('click', () => {
    if (inputLog.value === "") inputLog.style.border = "2px solid red";
});
inputLog.addEventListener('input', () => inputLog.style.border = "1px solid #ccc");

// EX 3: Contador de Cliques
let totalCliques = 0;
btnAddLog.addEventListener('click', () => {
    totalCliques++;
    document.querySelector('#contador-cliques').textContent = `Cliques no Gerar Log: ${totalCliques}`;
});

// EX 4: Esconder Elemento
document.querySelector('#btn-toggle-familia').addEventListener('click', () => {
    const box = document.querySelector('#container-pai');
    box.style.display = (box.style.display === "none") ? "block" : "none";
});

// EX 5: Reset de Input com ESC
inputLog.addEventListener('keydown', (e) => {
    if (e.key === "Escape") inputLog.value = "";
});


// --- 🟡 NÍVEL MÉDIO ---

// EX 6: Troca de Classe Única (Usando Delegação para ser mais eficiente)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('item-teste')) {
        document.querySelectorAll('.item-teste').forEach(i => i.classList.remove('highlight'));
        e.target.classList.add('highlight');
    }
});

// EX 8: Link Dinâmico
document.querySelector('#link-dinamico').addEventListener('click', (e) => {
    e.preventDefault();
    e.target.href = "https://www.google.com";
    alert("O link agora leva ao Google!");
    window.open(e.target.href, '_blank');
});

// EX 9: Busca Simples
document.querySelector('#input-busca').addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    document.querySelectorAll('.item-teste').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(termo) ? "block" : "none";
    });
});


// --- 🔴 NÍVEL DIFÍCIL (Arquitetura e Logs) ---

// EX 7, 10, 14: Adicionar Log com Validação e Persistência
btnAddLog.addEventListener('click', () => {
    const texto = inputLog.value;
    
    // EX 10: Validação de tamanho
    if (texto.length < 3) return alert("Erro: Digite pelo menos 3 caracteres!");

    const data = new Date().toLocaleDateString('pt-BR'); // EX 7: Incluir data
    adicionarLogNaTela(`[${data}] ${texto}`);
    inputLog.value = "";
    salvarDados(); // EX 14: Salvar no LocalStorage
});

function adicionarLogNaTela(texto) {
    const li = document.createElement('li');
    li.className = 'log-entry';
    // EX 11: Botões de mover inseridos dinamicamente
    li.innerHTML = `
        <span>${texto}</span>
        <div class="btns-controle">
            <button class="btn-subir">↑</button>
            <button class="btn-descer">↓</button>
            <button class="btn-delete">❌</button>
        </div>
    `;
    listaLogs.prepend(li);
}

// EX 11, 13, 15: Delegação Avançada no Container de Logs
listaLogs.addEventListener('click', (e) => {
    const logItem = e.target.closest('.log-entry');
    if (!logItem) return;

    // Deletar
    if (e.target.classList.contains('btn-delete')) logItem.remove();
    
    // EX 11: Mover Itens (Mudar ordem no DOM)
    if (e.target.classList.contains('btn-subir') && logItem.previousElementSibling) {
        listaLogs.insertBefore(logItem, logItem.previousElementSibling);
    }
    if (e.target.classList.contains('btn-descer') && logItem.nextElementSibling) {
        listaLogs.insertBefore(logItem.nextElementSibling, logItem);
    }

    // EX 15: Editar Mensagem (Transformar em prompt)
    if (e.target.tagName === 'SPAN') {
        const novoTexto = prompt("Edite sua mensagem:", e.target.textContent);
        if (novoTexto) e.target.textContent = novoTexto;
    }
    salvarDados();
});

// EX 13: Drag & Drop Visual (Efeito de Hover)
listaLogs.addEventListener('mouseover', (e) => {
    const log = e.target.closest('.log-entry');
    if(log) log.style.backgroundColor = "#f0f8ff";
});
listaLogs.addEventListener('mouseout', (e) => {
    const log = e.target.closest('.log-entry');
    if(log) log.style.backgroundColor = "";
});

// EX 12: Simulador de Digitação (Máquina de Escrever)
document.querySelector('#btn-maquina').addEventListener('click', () => {
    const campo = document.querySelector('#texto-simulador');
    const msg = "wesley é o melhor!";
    campo.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
        campo.textContent += msg[i++];
        if (i === msg.length) clearInterval(interval);
    }, 80);
});

// EX 14: Funções de Local Storage
function salvarDados() {
    const logs = [];
    document.querySelectorAll('.log-entry span').forEach(s => logs.push(s.textContent));
    localStorage.setItem('meus_logs_salvos', JSON.stringify(logs));
}

// Carregar ao iniciar a página
window.onload = () => {
    const salvos = JSON.parse(localStorage.getItem('meus_logs_salvos') || "[]");
    salvos.forEach(t => adicionarLogNaTela(t));
};

// --- FUNÇÕES DA TRILHA ORIGINAL ---
function explorarParentesco() {
    const alvo = document.querySelector('#filho-foco');
    console.log("Alvo:", alvo.textContent, "Pai:", alvo.parentElement);
}

document.querySelector('#btn-theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

document.querySelector('#btn-estilo-massa').addEventListener('click', () => {
    document.querySelectorAll('.item-teste').forEach(i => i.classList.add('highlight'));
});

document.querySelector('#btn-reset').addEventListener('click', () => {
    localStorage.removeItem('meus_logs_salvos');
    location.reload(); // Reseta a página e limpa tudo
});