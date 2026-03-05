/*
var pessoas = ['Caio', 'Júlia', 'Carla', 'Stefânia'] // Vetor (Array) -> Variável Composta
contador = 0 
for (0; contador < pessoas.length; contador ++) {
    console.log(pessoas[contador])
}
*/
// Frase importante: Um array é uma variável que tem vários elementos, cada elemento é composto pelo seu valor e sua chave de identifição (índice)
let números = [9, 0, 3, 8, 9]

// console.log(`Nosso vetor é ${números}`)

// x.push(y) // Adicionar o elemento y ao final do vetor x 
// x.length // Retorna a quantidade de elementos no vetor x
// x.sort() // Organiza o vetor x em ordem crescente
// for (x in y) {} // Cria um contador x igual a range do vetor y
// x.indexOf(y) // Retorna a posição do elemento y no vetor x 

/*
console.log(`O vetor 'números' tem ${números.length} elementos`)
console.log(`Vetor 'números' organizado em ordem crescente:`)
for (var contador = 0; contador < números.length; contador ++) {
    console.log(`${contador + 1}º valor - ${números.sort()[contador]}`)
}
*/

for (contador in números) {
    console.log(`${Number(contador) + 1}º valor - ${números.sort()[contador]}`)
}
console.log(`O valor 3 está na posição ${números.indexOf(3)}`)