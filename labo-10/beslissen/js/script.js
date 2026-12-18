// js/script.js - oefening 3: beslissen
// Test elke opdracht met meer dan één waarde: verander de variabele, bewaar, kijk.

// 3.1 Maak twee variabelen a en b en geef elk een getal.
//     Toon "a is groter dan b", "a is kleiner dan b" of "a is gelijk aan b".

const a = 49;
const b = 97;

if(a > b){
    console.log(`${a} is groter dan ${b}`);
}

else if(a < b){
    console.log(`${a} is kleiner dan ${b}`);
}

else if(a===b){
    console.log(`${a} is gelijk is aan ${b}`);
}

// 3.2 Maak een variabele temperatuur. Schrijf een if-ladder met drie takken
//     (onder 5, boven 25, en al de rest) die elk een zin naar keuze tonen.

const temperatuur = 19;

if (temperatuur < 5){
    console.log(`$temperatuur is ${temperatuur}°, het is koud.`);
}

else if(temperatuur > 25){
    console.log(`$temperatuur is ${temperatuur}°, het is warm.`);
}

else{
    console.log(`temperatuur is ${temperatuur}°, normaal weer.`);
}


// 3.3 Maak een variabele dagVanDeWeek met een waarde van 1 tot 7 (1 is maandag).
//     Zoek met een switch de naam van de dag.
//     Toon: De waarde van dagVanDeWeek is 3, dus vandaag is het woensdag.

const dagVanDeWeek = 3;

switch (dagVanDeWeek) {
    case 1:
       dag = "maandag";
       break;
    case 2:
        dag = "dinsdag";
        break;
    case 3:
        dag = "woensdag";
        break
    case 4:
        dag = "donderdag";
        break
    case 5:
        dag = "vrijdag";
        break
    case 6:
        dag = "zaterdag";
        break
    case 7:
        dag = "zondag";
        break
}

console.log(`${dag}`)



// 3.4 Maak een variabele getal met de waarde 800. Toon drie zinnen:
//     800 is (niet) deelbaar door 3
//     800 is (niet) deelbaar door 5
//     800 is (niet) deelbaar door 3 en door 5

const getal = 31;

let deelbaarDoor3 = false;
let deelbaarDoor5 = false;

if ((getal % 3) === 0){
    console.log(`${getal} is deelbaar door 3`);
}

else{
    console.log(`${getal} is niet deelbaar door 3`);
    deelbaarDoor3 = true;
}

if ((getal % 5) === 0){
    console.log(`${getal} is deelbaar door 5`);
}

else{
    console.log(`${getal} is niet deelbaar door 5`);
    deelbaarDoor5 = true;
}

if ((deelbaarDoor3 === deelbaarDoor5) === false){
    console.log(`${getal} is niet deelbaar door 3 en 5`);
}

else if ((deelbaarDoor3 === deelbaarDoor5) === true){
    console.log(`${getal} is deelbaar door 3 en 5`);
}


// 3.5 Maak een variabele aantal. Toon "1 koffie" als aantal 1 is, en anders
//     bijvoorbeeld "3 koffies". Gebruik een ternary.

