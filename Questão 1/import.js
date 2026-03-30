// (1)

function calcularTabuada(numero) {
    let tabuada = "(Tabuada de: " + numero + ")\n";
    for (let i = 1; i <= 10; i++) {
        tabuada += `${numero} x ${i} = ${numero * i}\n`;
    }
    return tabuada;
}

export { calcularTabuada };