// Declararea numerelor
let num1 = 15;
let num2 = 20;
let num3 = 12;

// Punem numerele într-un array
let numere = [num1, num2, num3];

// Sortăm array-ul în ordine descrescătoare
numere.sort(function(a, b) {
    return b - a;
});

// Afișăm rezultatul în consolă
console.log("Numerele în ordine descrescătoare sunt: " + numere.join(", "));

/*
Explicație:
- sort() ordonează elementele unui array.
- Funcția (a, b) => b - a stabilește ordinea descrescătoare.
- join(", ") transformă array-ul într-un șir de caractere cu virgule între valori.
Rezultat în consolă: 15, 12, 4
*/
