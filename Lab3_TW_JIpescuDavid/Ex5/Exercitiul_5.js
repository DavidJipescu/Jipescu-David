// a) Se dau trei numere (laturile)
let a = 7;
let b = 7;
let c = 7;

// b) Verificăm dacă pot forma un triunghi
// Condiția triunghiului: suma oricăror două laturi > a treia
if (a + b > c && a + c > b && b + c > a) {
    console.log(`Laturile ${a}, ${b}, ${c} pot forma un triunghi.`);

    // c) Determinăm tipul triunghiului
    if (a === b && b === c) {
        console.log("Triunghi echilateral (toate laturile sunt egale).");
    } else if (a === b || a === c || b === c) {
        console.log("Triunghi isoscel (două laturi sunt egale).");
    } else {
        console.log("Triunghi oarecare (toate laturile sunt diferite).");
    }
} else {
    console.log(`Laturile ${a}, ${b}, ${c} nu pot forma un triunghi!`);
}

/*
💬 Explicație:
- Pentru ca 3 laturi să formeze un triunghi, fiecare pereche de laturi trebuie să aibă suma mai mare decât a treia.
- Tipurile sunt determinate astfel:
   • echilateral → a = b = c
   • isoscel → două laturi egale
   • oarecare → toate diferite
*/
