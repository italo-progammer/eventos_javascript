/*onclick > Disparado quando recebe 1 clique do mouse.
ondblclick > Disparado quando recebe 2 cliques no mouse.
onmouseover > Disparado quando o mouse está sobre o elemento.
onmouseout > Disparado quando o mouse é movido para fora do elemento. 
onmousemove > Disparado quando o mouse é movido no elemento.
onmousedown > Disparado quando o clique do foi pressionado. 
onmouseup > Disparado quando o clique do botão é liberado. 
onfocus > Disparado quando o elemento recebe o foco. Válido para input,
onchange > Disparado quando existe uma mudança no conteudo. "Ao mudar".
onblur > Disparado quando o elemento perde o foco. 
onkeydown > Disparado quando uma tecla é pressionada. 
onkeypress > Disparado quando uma tela é pressionada e solta. 
onkeyup > Disparado quando uma tecla é solta sobre um elemento. 
onload > Disparado quando a página terminou de ser carregada. Body. 
onresize > Disparado quando há um redimencionamento da janela. 
*/

function eventoClick(){
    document.body.style.background = "yellow"; //responsável por alterar cor de fundo da página.
}

function eventoDblclick(){
    alert('evento de clique duplo');
}

function viraVermelho(){
    let div = document.getElementById("teste"); //Declaração da "div" não obrigatório, pode ser mais fácil para localizar em alguns casos. 
    div.style.backgroundColor = "red";
}

function viraAzul(){
    let div = document.getElementById("teste");
    div.style.backgroundColor = "blue";
}

function adicionaTexto(){
    let p = document.getElementById("texto");
    p.append("o mouse moveu<br>") //append responsável por adicionar itens ao passar o mouse sobre algum elemento. 
}

function limpaTexto(){
    document.getElementById("campoTexto").value = ""; //limpando campo texto
}

function mudou(){
    document.body.style.background = "yellow";
}

function teclaPressionada(){
    let input = document.getElementById("campoTexto").value;
    console.log(input);
}