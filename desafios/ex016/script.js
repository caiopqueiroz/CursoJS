function contar() {
    var iníciotxt = window.document.querySelector('input#iníciotxt')
    var fimtxt = window.document.querySelector('input#fimtxt')
    var passotxt = window.document.querySelector('input#passotxt')
    var início = Number(iníciotxt.value)
    var fim = Number(fimtxt.value)
    var passo = Number(passotxt.value) 

    var resultado = window.document.querySelector('div#resultado')
    resultado.innerHTML = 'Contando:<br>'

    if (início == 0 || fim == 0) {
        window.alert('[ Impossível contar! ]')
        resultado.innerHTML = 'Impossível contar!'
    } else {
        if (passo <= 0) {
            window.alert('[ Impossível contar! ] Passo definido com valor 1.')
            passo = 1
        }
        var contador = 0
        if (início < fim) {
            for (contador = início; contador <= fim; contador += passo) {
                resultado.innerHTML += `${contador} \u{1F449} `
            }
            resultado.innerHTML += `\u{1F3C1}`
        } else if (início > fim) {
            for (contador = início; contador >= fim; contador -= passo) {
                resultado.innerHTML += `${contador} \u{1F449} `
            }
            resultado.innerHTML += `\u{1F3C1}`
        } else {
            window.alert('[ Impossível contar! ]')
            resultado.innerHTML = 'Impossível contar!'
        }
    }
}