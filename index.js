//laço for

function contador() {
    //Para nao atualizar a pagina
    event.preventDefault();

    //pegar o valor do input numero
    let numero = document.getElementById("numero").value
    let resultado = document.getElementById("resultado")

    resultado.innerHTML = "o numero que voce digitou foi : " + numero

    //laço for 
    for (let contador = 0; contador < 10; contador++) {
        console.log(`${contador} X ${numero}` + "=" + contador * numero)


    }

}