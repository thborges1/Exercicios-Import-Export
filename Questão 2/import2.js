function exibirMaiorMenor(listaNumeros) {
    const maior = Math.max(...listaNumeros);
    const menor = Math.min(...listaNumeros);
    console.log(`O maior número é: ${maior}`);
    console.log(`O menor número é: ${menor}`);

}

export { exibirMaiorMenor };