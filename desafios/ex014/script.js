function carregar() {
    var mensagem = window.document.querySelector('div#mensagem')
    var hora = new Date().getHours()
    mensagem.innerHTML += `${hora} horas.`
    var foto = window.document.querySelector('img#imagem')


    if (hora > 18) {
        document.body.style.background = 'rgb(35, 6, 54)'
        document.body.style.color = 'white'
    } else if (hora > 11) {
        document.body.style.background = 'orange'
        foto.src = 'tarde.png'
    } else if (hora > 5) {
        document.body.style.background = 'rgb(209, 206, 64)'
        foto.src = 'manha.png'
    } else {
        document.body.style.background = 'black'
        document.body.style.color = 'white'
}
}