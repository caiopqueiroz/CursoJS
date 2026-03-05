function gerarTabuada() {
    // Acessando o valor digitado pelo usuário
    var númerotxt = window.document.querySelector('input#númerotxt')
    if (númerotxt.value.length == 0) {
        // Mensagem de erro caso não tenha sido digitado nenhum número
        window.alert('[ ERRO ] Digite um número')
    } else {
        // Convertendo o valor para número
        var número = Number(númerotxt.value)
        
        // Acessando o select pra mostrar a tabuada
        var tabuada = window.document.querySelector('select#tabuada')
        tabuada.innerHTML = ''

        // Mostrando a tabuada
        var contador = 1
        for(contador == 1; contador <= 10; contador ++) {
            var item = document.createElement('option')
            item.text = `${número} x ${contador} = ${número * contador}`
            item.value = `tabuada${contador}`
            tabuada.appendChild(item)
        }
    }
}