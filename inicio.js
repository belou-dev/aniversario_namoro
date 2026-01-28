function concluir() {
    var esco = window.document.getElementsByName('esco')
    if (esco[0].checked) {
        window.location.href = 'coracao.html'
    } else {
        window.alert ('[ERRO] Pense melhor')
    }
}

function atualizarCronometro() {
    const dataPassada = new Date('2025-07-28T00:00:00'); // COLOQUE A DATA AQUI (Ano-Mês-Dia)
    const agora = new Date();
    
    let anos = agora.getFullYear() - dataPassada.getFullYear();
    let meses = agora.getMonth() - dataPassada.getMonth();
    let dias = agora.getDate() - dataPassada.getDate();

    // Ajuste para meses e anos negativos (quando o dia/mês atual é menor que o passado)
    if (dias < 0) {
        meses--;
        dias += new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
    }
    if (meses < 0) {
        anos--;
        meses += 12;
    }

    // Cálculo de Horas, Minutos e Segundos
    const diffMilissegundos = agora - dataPassada;
    const horas = agora.getHours();
    const minutos = agora.getMinutes();
    const segundos = agora.getSeconds();

    // Exibe no HTML
    document.getElementById('hora').innerHTML = 
        `${anos} anos, ${meses} meses, ${dias} dias,`;
    document.getElementById('min').innerHTML = 
        `${horas}h ${minutos}m ${segundos}s`;
}

// Atualiza a cada 1 segundo
setInterval(atualizarCronometro, 1000);
atualizarCronometro(); // Chama uma vez ao carregar


