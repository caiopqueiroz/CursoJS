var hora = new Date().getHours()
console.log(`São ${hora} horas.`)
if (hora > 18) {
    console.log('É noite. Boa noite!')
} else if (hora > 11) {
    console.log('É tarde. Boa tarde!')
} else if (hora > 4) {
    console.log('É manhã. Bom dia!')
} else {
    console.log('É madrugada. Vá dormir!')
}