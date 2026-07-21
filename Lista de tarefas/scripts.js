const tarefa = document.getElementById('tarefa')
const tarefaPen = document.getElementById('campoTarefasPen')
const tarefaFin = document.getElementById('campoTarefasFin')

function adicionar(){
    let task = String(tarefa.value)
    let novaTarefa = document.createElement("p")
    novaTarefa.textContent = `${task}`
    tarefaPen.appendChild(novaTarefa)
}