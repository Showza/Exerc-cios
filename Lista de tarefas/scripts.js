const inputTarefa = document.getElementById('inputTarefa')
const tarefaPen = document.getElementById('campoTarefasPen')

inputTarefa.addEventListener('keydown', function (enter) { //Fica "ouvindo" para ver se uma tecla foi pressionada no inputTarefa e com isso inicia a function (enter)
    if (enter.key === 'Enter') { // Verifica se a tecla pressionada foi o Enter
        enter.preventDefault(); // Evita comportamentos padrão indesejados
        adicionar(); // Chama a função 
        inputTarefa.value = '' // Limpa o input, removendo o que foi escrito 
    }
})

function adicionar() {
    // Valida se o inputTarefa tem alguma caractere digitado e depois valida se o que foi digitado é um número, se não for retorna true
    if (inputTarefa.value.length !== 0 && isNaN(inputTarefa.value)) {
        let tarefa = String(inputTarefa.value)
        let novaTarefa = document.createElement("p")
        let checkbox = document.createElement("input")
        checkbox.type = 'checkbox'
        novaTarefa.style.cssText = 'display: inline; padding: 10px;'
        checkbox.style.cssText = 'display: inline'
        novaTarefa.textContent = `${tarefa}`
        tarefaPen.append(novaTarefa, checkbox)
        inputTarefa.value = ''

        checkbox.addEventListener('mousedown', function (checkFin) {
            novaTarefa.style.cssText = 'display: inline; padding: 10px; text-decoration: line-through; color: gray;'
        })

    }
    else {
        alert('Digite uma tarefa válida')
        inputTarefa.value = ''
    }
}
