/* Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.

Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.

Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.
*/
let contador1 = 1;
let contador2 = 10;
let contador3;
let contador4;
let cont4 = 0;
let escolha = prompt('Qual contador voce deseja?');

if (escolha == 1){
    while (contador1 != 11) {
        console.log(`contador 1: ${contador1}`);
        contador1++;
    }

} else if (escolha == 2) {
    while (contador2 != 0) {
        console.log(`contador 2: ${contador2}`);
        contador2--;
    }
} else if(escolha == 3) {
    contador3 = prompt('Escolha um numero para fazer uma contagem regressiva:');
    while (contador3 >= 0) {
        console.log(`contador 3: ${contador3}`);
        contador3--;
    }
} else {
    contador4 = prompt('Escolha um numero para fazer uma contagem progressiva');
    while (cont4 <= contador4) {
        console.log(`contador 4: ${cont4}`);
        cont4++;
    }
}