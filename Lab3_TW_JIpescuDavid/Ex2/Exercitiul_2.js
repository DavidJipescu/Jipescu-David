// Declarațiile de variabile
let tranzactie1 = true;
let tranzactie2 = false;

let rezultatText = ""; // variabilă pentru afișarea pe pagină

// Instrucțiunea if pentru tranzactie1
if (tranzactie1) {
    rezultatText += "Tranzactie 1: Tranzactie acceptata!<br>";
}

// Instrucțiunea if-else pentru tranzactie2
if (tranzactie2) {
    rezultatText += "Tranzactie 2: Tranzactie acceptata!<br>";
} else {
    rezultatText += "Tranzactie 2: Tranzactie refuzata!<br>";
}

// Afișăm rezultatul pe pagină
document.getElementById("rezultat").innerHTML = rezultatText;

/*
Descriere comportament:
- În primul caz, tranzactie1 are valoarea true, deci instrucțiunea IF este executată, 
  iar mesajul "Tranzactie acceptata!" este afișat.
- În al doilea caz, tranzactie2 este false, deci blocul IF nu se execută, 
  ci se execută ramura ELSE, afișând "Tranzactie refuzata!".

Explicație:
Instrucțiunea IF execută codul din interior doar dacă expresia condițională este TRUE.
Dacă este FALSE și există un ELSE, se execută ramura ELSE.
*/
