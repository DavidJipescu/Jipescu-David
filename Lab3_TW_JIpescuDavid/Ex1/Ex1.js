// Introducerea datelor de la utilizator
let myName = prompt("Introdu prenumele tău:");
let mySurname = prompt("Introdu numele tău:");
let myAge = Number(prompt("Introdu vârsta ta:"));
let studyYear = 3;
let myHobby = prompt("Introdu un hobby de-al tău:");

// Modificare valoare myAge pentru a deveni 25
myAge += 25 - myAge;

// Afișare text în consolă folosind concatenare
console.log("Buna! Ma numesc " + mySurname + " " + myName + 
            " și am " + myAge + " ani. Sunt la Universitatea Politehnica Bucuresti, în anul " +
            studyYear + ". Unul dintre hobby-urile mele este " + myHobby + ".");

// Afișare text folosind placeholders (template literals)
console.log(`Buna! Ma numesc ${mySurname} ${myName} și am ${myAge} ani.
Sunt la Universitatea Politehnica Bucuresti, în anul ${studyYear}.
Unul dintre hobby-urile mele este ${myHobby}.`);

// Afișare tipul variabilelor
console.log("Tipul variabilei myName este: " + typeof myName);
console.log("Tipul variabilei myAge este: " + typeof myAge);
console.log("Tipul variabilei myHobby este: " + typeof myHobby);
