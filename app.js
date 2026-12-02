const chamados = [];

const form = document.getElementById('form-chamado');
const ipTitulo = document.getElementById('titulo');
const slcPrioridade = document.getElementById('prioridade');
const lstChamados = document.getElementById('lista-chamados');
const contador = document.getElementById('contador');

//document.write('Olá');

form.addEventListener('submit',
        (evento) =>
        {
            evento.preventDefault();
            const novoChamado = {
                
                id: Date.now(),
                titulo: ipTitulo.value.trim(),
                prioridade: slcPrioridade.value,
                status: 'ABERTO'
            }

            chamados.push(novoChamado);
            renderizarChamados();

            form.reset();
            ipTitulo.focus();
        }
)

function renderizarChamados()
{
    contador.textContent = chamados.length;

    lstChamados.innerHTML = chamados.map(
                (chamado)=>
                
                    `<div class="item-chamado">
                        <strong>#${chamado.id} - ${chamado.titulo}</strong><br>
                        <small>Prioridade: <b>${chamado.prioridade}</b> | Status: ${chamado.status}</small>
                    </div>`
    ).join('');
}