function exibirPares(){
    const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const numerosPares = numeros.filter(num => num % 2 === 0);
    console.log("Números pares:", numerosPares);

    return numerosPares;
}

export { exibirPares };