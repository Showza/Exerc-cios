var inputTarefa = document.getElementById('inputTarefa')
var tarefasPen = document.getElementById('campoTarefasPen')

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
        var tarefa = String(inputTarefa.value)
        var novaTarefa = document.createElement("p")
        novaTarefa.classList.add('novaTarefa')
        novaTarefa.textContent = `${tarefa}`

        var checkbox = document.createElement("input")
        checkbox.classList.add('checkbox')
        checkbox.type = 'checkbox'
        
        var lixeira = document.createElement("input")
        lixeira.type = 'button'
        lixeira.value = 'Excluir'
        lixeira.classList.add('lixeira')

        tarefasPen.append(novaTarefa, checkbox, lixeira)
        inputTarefa.value = ''

        checkbox.addEventListener('change', function (checkFin) {
            if (checkbox.checked){
                novaTarefa.style.cssText = 'text-decoration: line-through; color: gray;'
            }
            else{
                novaTarefa.style.cssText = 'text-decoration: none; color: black;'
            }
        })

        lixeira.addEventListener('mousedown', function (excluir){
            tarefasPen.remove(novaTarefa, checkbox, lixeira);
        })
    }
    else {
        alert('Digite uma tarefa válida')
        inputTarefa.value = ''
    }
}
