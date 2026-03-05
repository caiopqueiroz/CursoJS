/*
var números = [0, 3, 6, 3, 9, 10]
for (contador = 0; contador < números.length; contador ++) {
    console.log(números[contador])
}
function parOuÍmpar(número) {
	if (número % 2 == 0) {
		return 'Par'
	} else {
		return 'Ímpar'
	}
}
// parOuÍmpar(6) -> chamada
// número -> parâmetro
// if else -> ação
// 'Par' 'Ímpar' -> retorno 


let resultado = parOuÍmpar(6) 
console.log(resultado)

function somar(número1=0, número2=0) {
    soma = número1 + número2
    return soma
}
// somar(8, 4) -> chamada
// número1 número2 -> parâmetros
// número1 + número2 -> ação
// soma -> retorno


let resultado = somar(8, 4)
console.log(`A soma é igual à ${resultado}`)

let dobrar = function(número) {
    return número * 2
}
// dobrar(90) -> chamada
// número -> parâmetro
// número * 2 -> ação e retorno


var dobro90 = dobrar(90)
console.log(dobro90)
*/
function fatorial(número) {
    for (let contador = número - 1; contador > 1; contador --) {
        número *= contador
    }
    return número
}
// fatorial(3) -> chamada
// número -> parâmetro
// for -> ação 
// número -> returno


console.log(fatorial(3))

function fatorialRec(valor) {
    if (valor == 1) {
        return 1
    } else {
        return valor * fatorialRec(valor - 1)
    }
}


console.log(fatorialRec(5))