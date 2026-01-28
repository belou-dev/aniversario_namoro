function concluir() {
    var txt = window.document.getElementById('txt')
    var res = window.document.getElementById('res')
    var nome = txt.value
    var nomemais = nome.toLowerCase()
    if (nomemais == 'erica' || nomemais == 'érica') {
        window.location.href = 'inicio.html'
    } else {
        window.alert ('[ERRO] VOCÊ NÃO É A ERICA SAIAAAAA!')
    }
}