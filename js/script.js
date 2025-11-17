let tentativas = 6;
let listaDinamica = [];
let palavraSecretaCategoria;
let palavraSecretaSorteada;
const palavras = [
    palavra001 = {
        nome: "IRLANDA",
        categoria: "LUGARES"
    },
    palavra002 = {
        nome: "EQUADOR",
        categoria: "LUGARES"
    },
    palavra003 = {
        nome: "MALTA",
        categoria: "LUGARES"
    },
    palavra004 = {
        nome: "BRASIL",
        categoria: "LUGARES"
    },
    palavra005 = {
        nome: "INGLATERRA",
        categoria: "LUGARES"
    },
    palavra006 = {
        nome: "TOQUIO",
        categoria: "LUGARES"
    },
    palavra007 = {
        nome: "QATAR",
        categoria: "LUGARES"
    },
    palavra008 = {
        nome: "ARGENTINA",
        categoria: "LUGARES"
    },
    palavra009 = {
        nome: "ANDORRA",
        categoria: "LUGARES"
    },
    palavra010 = {
        nome: "CAZAQUISTAO",
        categoria: "LUGARES"
    },
    palavra011 = {
        nome: "BICICLETA",
        categoria: "TRANSPORTE"
    },
    palavra012 = {
        nome: "LANCHA",
        categoria: "TRANSPORTE"
    },
    palavra013 = {
        nome: "NAVIO",
        categoria: "TRANSPORTE"
    },
    palavra014 = {
        nome: "TELEFERICO",
        categoria: "TRANSPORTE"
    },
    palavra015 = {
        nome: "MOTOCICLETA",
        categoria: "TRANSPORTE"
    },
    palavra016 = {
        nome: "BARCO",
        categoria: "TRANSPORTE"
    },
    palavra017 = {
        nome: "AERONAVE",
        categoria: "TRANSPORTE"
    },
    palavra018 = {
        nome: "TREM",
        categoria: "TRANSPORTE"
    },
    palavra019 = {
        nome: "CAIAQUE",
        categoria: "TRANSPORTE"
    },
    palavra020 = {
        nome: "CARRO",
        categoria: "TRANSPORTE"
    },
    palavra021 = {
        nome: "CHUVEIRO",
        categoria: "OBJETOS"
    },
    palavra022 = {
        nome: "CHAVE",
        categoria: "OBJETOS"
    },
    palavra023 = {
        nome: "LAPIS",
        categoria: "OBJETOS"
    },
    palavra024 = {
        nome: "CONTROLE",
        categoria: "OBJETOS"
    },
    palavra025 = {
        nome: "LAMPADA",
        categoria: "OBJETOS"
    },
    palavra026 = {
        nome: "SINO",
        categoria: "OBJETOS"
    },
    palavra027 = {
        nome: "CELULAR",
        categoria: "OBJETOS"
    },
    palavra028 = {
        nome: "CORTINA",
        categoria: "OBJETOS"
    },
    palavra029 = {
        nome: "CADEIRA",
        categoria: "OBJETOS"
    },
    palavra030 = {
        nome: "TELEFONE",
        categoria: "OBJETOS"
    },
    palavra031 = {
        nome: "LASANHA",
        categoria: "ALIMENTOS"
    },
    palavra032 = {
        nome: "MELANCIA",
        categoria: "ALIMENTOS"
    },
    palavra033 = {
        nome: "ESFIRRA",
        categoria: "ALIMENTOS"
    },
    palavra034 = {
        nome: "SOFIOLI",
        categoria: "ALIMENTOS"
    },
    palavra035 = {
        nome: "MACARRAO",
        categoria: "ALIMENTOS"
    },
    palavra036 = {
        nome: "PANQUECA",
        categoria: "ALIMENTOS"
    },
    palavra037 = {
        nome: "MANGA",
        categoria: "ALIMENTOS"
    },
    palavra038 = {
        nome: "TEMAKI",
        categoria: "ALIMENTOS"
    },
    palavra039 = {
        nome: "ARROZ",
        categoria: "ALIMENTOS"
    },
    palavra040 = {
        nome: "BATATA",
        categoria: "ALIMENTOS"
    },
    palavra041 = {
        nome: "TUBARAO",
        categoria: "ANIMAL"
    },
    palavra042 = {
        nome: "HIPOPOTAMO",
        categoria: "ANIMAL"
    },
    palavra043 = {
        nome: "ZEBRA",
        categoria: "ANIMAL"
    },
    palavra044 = {
        nome: "CALANGO",
        categoria: "ANIMAL"
    },
    palavra045 = {
        nome: "SAGUI",
        categoria: "ANIMAL"
    },
    palavra046 = {
        nome: "CACHORRO",
        categoria: "ANIMAL"
    },
    palavra047 = {
        nome: "ELEFANTE",
        categoria: "ANIMAL"
    },
    palavra048 = {
        nome: "COBRA",
        categoria: "ANIMAL"
    },
    palavra049 = {
        nome: "AXOLOTE",
        categoria: "ANIMAL"
    },
    palavra050 = {
        nome: "ARRAIA",
        categoria: "ANIMAL"
    }
];


criarPalavraSecreta();
function criarPalavraSecreta(){
    const indexPalavra = parseInt(Math.random() * palavras.length)


    palavraSecretaSorteada = palavras[indexPalavra].nome;
    palavraSecretaCategoria = palavras[indexPalavra].categoria;
    console.log(palavraSecretaSorteada)
    console.log(palavraSecretaCategoria)
}

montarPalavraNaTela();
function montarPalavraNaTela(){
    const categoria = document.getElementById("categoria");
    categoria.innerHTML = palavraSecretaCategoria;

    const palavraTela = document.getElementById("palava-secreta");
    palavraTela.innerHTML = "";

    for(i = 0; i < palavraSecretaSorteada.length; i++){
        if(listaDinamica[i] == undefined){
            listaDinamica[i] = "&nbsp;" /* &nbsp; gera um espaço no html */
            palavraTela.innerHTML = palavraTela.innerHTML + "<div class='letras'>" + listaDinamica[i] + "</div>"
        }
        else{
            palavraTela.innerHTML = palavraTela.innerHTML + "<div class='letras'>" + listaDinamica[i] + "</div>"
        }
    }
}

function verificaLetraEscolhida(letra){
    document.getElementById("tecla-" + letra).disabled = true;
    if(tentativas > 0)
    {
        mudarStyleLetra("tecla-" + letra);
        comparalistas(letra);
        montarPalavraNaTela();
    }
}

function mudarStyleLetra(tecla){
    document.getElementById(tecla).style.background = "#c71585";
    document.getElementById(tecla).style.color = "#ffffff";
}

function comparalistas(letra){
    const pos = palavraSecretaSorteada.indexOf(letra)
    if(pos < 0){
        tentativas--
        carregaImagemForca();
        if(tentativas == 0)
        {
            abreModal("OPS!", "Não foi dessa vez... A palavra secreta era <br>" + palavraSecretaSorteada);
        }
    }else{
        for(i = 0; i < palavraSecretaSorteada.length; i++ )
        {
            if(palavraSecretaSorteada[i] == letra){
                listaDinamica[i] = letra;
            }
        }
    }

    let vitoria = true;
    for(i = 0; i < palavraSecretaSorteada.length; i++ ){
        if(palavraSecretaSorteada[i] != listaDinamica [i]){
            vitoria = false;
        }
    }

    if(vitoria == true)
    {
        abreModal("PARABÉNS!", "Você venceu..."); 
        tentivas = 0;
    }
    
}

function carregaImagemForca(){
    switch(tentativas){
        case 5:
            document.getElementById("imagem").style.background = "url('./img/forca01.png')";
            break;
        case 4:
            document.getElementById("imagem").style.background = "url('./img/forca02.png')";
            break;
        case 3:
            document.getElementById("imagem").style.background = "url('./img/forca03.png')";
            break;
        case 2:
            document.getElementById("imagem").style.background = "url('./img/forca04.png')";
            break;
        case 1:
            document.getElementById("imagem").style.background = "url('./img/forca05.png')";
            break;
        case 0:
            document.getElementById("imagem").style.background = "url('./img/forca06.png')";
            break;
        default:
            document.getElementById("imagem").style.background = "url('./img/forca.png')";
            break;
    }
}

function abreModal( titulo, mensagem){
    let modalTitulo = document.getElementById("exampleModalLabel");
    modalTitulo.innerText = titulo;

    let modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = mensagem;

    $("#myModal").modal({
        });
}

let btnReiniciar = document.querySelector("#btnReiniciar")
btnReiniciar.addEventListener("click", function(){
    location.reload();
});