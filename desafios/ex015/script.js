function verificar() {
    // Buscando o ano da máquina e calculando idade
    var anotxt = window.document.querySelector('input#anotxt') 
    var ano = Number(anotxt.value) 
    idade = new Date().getFullYear() - ano
    
    // Execução do programa
    if (idade < 0 || idade >= 122) { // Erro em caso de idade impossível
        window.alert('[ ERRO ] Verifique os dados e tente novamente.')
    } else { // Caso de idade compatível
        // Criação do elemento imagem (ainda vazio)
        var imagem = window.document.createElement('img')
        imagem.setAttribute('id', 'foto')
        
        // Acessando o radio 'sexo' (0 = Masculino, 1 = Feminino)
        var sexo = window.document.getElementsByName('sexo')
        var gênero = ''
        
        // Em caso de sexo masculino
        if (sexo[0].checked) {
            gênero = 'Homem'
            if (idade > 59) { // Mostrando a imagem de acordo com a idade
                // Idoso
                imagem.setAttribute('src', 'homemidoso.png')
            } else if (idade > 25) {
                // Adulto
                imagem.setAttribute('src', 'homemadulto.png')
            } else if (idade > 17) {
                // Jovem
                imagem.setAttribute('src', 'homemjovem.png')
            } else {
                // Criança
                imagem.setAttribute('src', 'homemcriança.png')
            }
        
        // Em caso de sexo feminino
        } else {
            gênero = 'Mulher'
            if (idade > 59) { // Mostrando a imagem de acordo com a idade
                // Idosa
                imagem.setAttribute('src', 'mulheridosa.png')
            } else if (idade > 25) {
                // Adulta
                imagem.setAttribute('src', 'mulheradulta.png')
            } else if (idade > 17) {
                // Jovem
                imagem.setAttribute('src', 'mulherjovem.png')
            } else {
                // Criança
                imagem.setAttribute('src', 'mulhercriança.png')
            }

        }

         // Aumento do painel para mostrar o resultado
        var painel = window.document.querySelector('section#painel')
        painel.style.height = '390px'
        
        // Mostrando o resultado
        var resultado = window.document.querySelector('div#resultado')
        resultado.innerHTML = `<p>O usuário tem ${idade} anos e é ${gênero}.</p>`
        resultado.appendChild(imagem)
    }    
}