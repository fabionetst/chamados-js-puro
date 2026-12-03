const STORAGE_KEY = 'chamados_ti_v1';

// Carrega dados salvos no navegador ou inicia array vazio
let chamados = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let filtroAtual = 'TODOS';

const form = document.getElementById('form-chamado');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaChamados = document.getElementById('lista-chamados');
const contador = document.getElementById('contador');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

function salvarNoNavegador() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chamados));
}

// 1. Criar novo chamado
form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const novoChamado = {
        id: Date.now(),
        titulo: inputTitulo.value.trim(),
        prioridade: selectPrioridade.value,
        status: 'ABERTO'
    };

    chamados.push(novoChamado);
    salvarNoNavegador();
    renderizarChamados();

    form.reset();
    inputTitulo.focus();
});

// 2. Alternar status entre ABERTO e RESOLVIDO
function alternarStatus(id) {
    chamados = chamados.map((chamado) => {
        if (chamado.id === id) {
            const novoStatus = chamado.status === 'ABERTO' ? 'RESOLVIDO' : 'ABERTO';
            return { ...chamado, status: novoStatus };
        }
        return chamado;
    });

    salvarNoNavegador();
    renderizarChamados();
}

// 3. Excluir chamado
function excluirChamado(id) {
    chamados = chamados.filter((chamado) => chamado.id !== id);
    salvarNoNavegador();
    renderizarChamados();
}

// 4. Eventos da barra de filtros
botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach((b) => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        filtroAtual = botao.dataset.filtro;
        renderizarChamados();
    });
});

// 5. Renderizar lista filtrada na tela
function renderizarChamados() {
    const chamadosFiltrados = chamados.filter((chamado) => {
        if (filtroAtual === 'TODOS') return true;
        return chamado.status === filtroAtual;
    });

    contador.textContent = chamadosFiltrados.length;

    if (chamadosFiltrados.length === 0) {
        listaChamados.innerHTML = '<p style="color: #6b7280;">Nenhum chamado encontrado neste filtro.</p>';
        return;
    }

    listaChamados.innerHTML = chamadosFiltrados.map((chamado) => {
        const estaResolvido = chamado.status === 'RESOLVIDO';
        return `
            <div class="item-chamado ${estaResolvido ? 'resolvido' : ''}">
                <div>
                    <strong class="titulo-chamado">#${chamado.id} - ${chamado.titulo}</strong><br>
                    <small>Prioridade: <b>${chamado.prioridade}</b> | Status: ${chamado.status}</small>
                </div>
                <div class="acoes">
                    <button class="btn-acao btn-resolver" onclick="alternarStatus(${chamado.id})">
                        ${estaResolvido ? 'Reabrir' : 'Concluir'}
                    </button>
                    <button class="btn-acao btn-excluir" onclick="excluirChamado(${chamado.id})">
                        Excluir
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Renderiza os dados existentes assim que a página carrega
renderizarChamados();