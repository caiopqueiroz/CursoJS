let pessoa = 
{nome:'Júlia', 
peso:60, 
ganharPeso(valor) {
    this.peso += valor
    return `${this.nome} treinou bastante e conseguiu aumentar seu peso em ${valor} kg - totalizando ${this.peso} kg`
}}

console.log(pessoa.ganharPeso(10))
console.log(pessoa.ganharPeso(5))