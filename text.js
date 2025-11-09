const textIntro = "Desenvolvedor em andamento";
const elementIntro = document.getElementById("texto"); 
const tempoIntro = 90;

function digitar(texto, elemento, tempo) {
    let i = 0;
    
    function typeWriter() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(typeWriter, tempo); 
        }
    }

    typeWriter();
}

let intervaloApagar = null;

function apagar(elemento, tempoApagar) {
    let textoAtual = elemento.textContent;
    let i = textoAtual.length;

    if (intervaloApagar) clearInterval(intervaloApagar);

    intervaloApagar = setInterval(() => {
        if (document.hidden) return;

        if (i > 0) {
            textoAtual = textoAtual.slice(0, -1);
            elemento.textContent = textoAtual;
            i--;
        } else {
            clearInterval(intervaloApagar);
            intervaloApagar = null;
            indiceTextoAtual = (indiceTextoAtual + 1) % textosParaLoop.length;
            const proximoTexto = textosParaLoop[indiceTextoAtual];
            loopCargo(proximoTexto, elemento, tempoCargo);
        }
    }, tempoApagar);
}

digitar(textIntro, elementIntro, tempoIntro); 