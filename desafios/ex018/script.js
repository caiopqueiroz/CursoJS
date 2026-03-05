var números = []
var resultado = window.document.querySelector('div#resultado')
var principal = window.document.querySelector('div#principal')
var somaNúmeros = 0 


function adicionar() {
    var númerotxt = window.document.querySelector('input#númerotxt')
    if (númerotxt.value.length == 0) {
        window.alert('[ ERRO ] Por favor, digite um número')
    } else {
        var número = Number(númerotxt.value)
        if (números.indexOf(número) == -1) {
            if (número <= 100 && número >= 1) {
                números.push(número)
                números.sort((a, b) => a - b)
                somaNúmeros += número
                var listaNúmeros = window.document.querySelector('select#listaNúmeros')
                var opção = window.document.createElement('option')
                opção.text = `Número ${número} adicionado`
                listaNúmeros.appendChild(opção)
                resultado.innerHTML = ''
            } else {
                window.alert('[ ERRO ] Por favor, digite em número de 1 a 100')
            }
        } else {
            window.alert('[ ERRO ] Por favor, digite um número diferente')
        }
    }
    númerotxt.value = ''
    númerotxt.focus()
}


function finalizar() {
    if (números.length > 0) {
        resultado.innerHTML = `Ao todo, temos ${números.length} valores informados<br><br>`
        resultado.innerHTML += `O maior valor informado foi ${números[números.length - 1]}<br><br>`
        resultado.innerHTML += `O menor valor informado foi ${números[0]}<br><br>`
        resultado.innerHTML += `Somando todos os valores, temos ${somaNúmeros}<br><br>`
        resultado.innerHTML += `A média dos valores informados é ${somaNúmeros / números.length}`
    } else {
        window.alert('[ ERRO ] Por favor, adicione um número')
    }
}


function saibaMais() {
    principal.innerHTML = ''
    resultado.innerHTML = ''
    principal.innerHTML = 'Bem-vindo(a)! Meu nome é Caio e estou aprendendo programação.<br><br>Este é um "site" que fiz como parte de uma lista de exercícios para praticar o uso das ferramentas Java Script, HTML e Css.<br><br>O objetivo do Analisador de Números é receber uma quantidade qualquer de valores numéricos do usuário e, quando o botão Finalizar for pressionado, o site retornará uma mini-análise dos valores, incluindo:<br><br>Total de valores<br>Maior valor<br>Menor Valor<br>Soma dos valores<br>Média aritmética dos valores<br><br>Recarregue a página para testar!'
}