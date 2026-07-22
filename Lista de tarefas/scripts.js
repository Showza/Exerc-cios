const inputTarefa = document.getElementById('inputTarefa')
const tarefaPen = document.getElementById('campoTarefasPen')
const tarefaFin = document.getElementById('campoTarefasFin')

inputTarefa.addEventListener('keydown', function(event) {
            // Verifica se a tecla pressionada foi o Enter
            if (event.key === 'Enter') {
                event.preventDefault(); // Evita comportamentos padrão indesejados
                adicionar(); // Chama a sua função
                inputTarefa.value = ''
            }
        });

function adicionar(){
    let tarefa = String(inputTarefa.value) 
    let novaTarefa = document.createElement("p") 
    novaTarefa.textContent = `${tarefa}` 
    tarefaPen.appendChild(novaTarefa) 
    inputTarefa.value = ''
}