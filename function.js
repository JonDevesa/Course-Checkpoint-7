function calcularNumero(a, b, c, d) {
  
    let suma1 = a + b;

    let suma2 = c + d;

    let resultado = suma1 * suma2;

    if (resultado > 50) {
        console.log("¡El número es mayor que 50!");
    } else {
        console.log("¡El número es menor que 50!");
    }
}

calcularNumero(1, 1, 1, 1);
calcularNumero(5, 5, 5, 5);