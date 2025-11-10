// Funcție care verifică dacă 4 laturi pot forma un dreptunghi
function verificaDreptunghi(a, b, c, d) {
    console.log(`Se verifică laturile: ${a}, ${b}, ${c}, ${d}`);

    if (a === c && b === d) {
        let perimetru = 2 * (a + b);
        let aria = a * b;

        console.log("Cele 4 numere pot reprezenta laturi ale unui dreptunghi!");
        console.log("Perimetrul este: " + perimetru + ".");
        console.log("Aria este: " + aria + ".");
    } else {
        console.log("Cele 4 numere nu pot reprezenta laturi ale unui dreptunghi!");
    }

    console.log("-------------------------------------------");
}

// Caz 1: laturile care NU formează dreptunghi
verificaDreptunghi(25, 4, 25, 16);

// Caz 2: laturile care formează dreptunghi
verificaDreptunghi(13, 17, 13, 17);

/*
Explicație:
- Un dreptunghi are laturile opuse egale: a = c și b = d.
- În primul caz (25, 4, 25, 16) → NU sunt egale perechile opuse → nu e dreptunghi.
- În al doilea caz (13, 17, 13, 17) → da, formează dreptunghi.
  • Perimetru = 2 × (13 + 17) = 60
  • Arie = 13 × 17 = 221
*/
