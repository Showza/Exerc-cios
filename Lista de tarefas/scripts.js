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
    var tarefa = String(inputTarefa.value) 
    var novaTarefa = document.createElement("p")
    var checkbox = document.createElement("input")
    checkbox.type = 'checkbox'
    checkbox.id = 'checkbox'
    novaTarefa.style.cssText = 'display: inline; padding: 10px;'
    checkbox.style.cssText = 'display: inline;'
    novaTarefa.textContent = `${tarefa}` 
    tarefaPen.append(novaTarefa, checkbox) 
    inputTarefa.value = ''

    checkbox.addEventListener('change', function(checkFin){
    novaTarefa.style.cssText = 'text-decoration: line-through; color: gray;'
})
}

