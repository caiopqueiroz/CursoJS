/*
0 = Domingo
1 = Segunda
2 = Terça
3 = Quarta
4 = Quinta
5 = Sexta
6 = Sábado
*/
var númeroDia = new Date().getDay()
switch (númeroDia) {
    case 0:
        diaSemana = 'domingo'
        break
    case 1:
        diaSemana = 'segunda'
        break
    case 2:
        diaSemana = 'terça'
        break
    case 3:
        diaSemana = 'quarta'
        break
    case 4:
        diaSemana = 'quinta'
        break
    case 5:
        diaSemana = 'sexta'
        break
    default:
        diaSemana = 'sábado'
        break
}
if (númeroDia == 0 || númeroDia == 6) {
    console.log(`Hoje é ${diaSemana}.`)
} else {
    console.log(`Hoje é ${diaSemana}-feira.`)
}