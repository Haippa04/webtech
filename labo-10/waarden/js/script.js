// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)

const voornaam = "Kofi";
const achternaam = "Appiah";
let woonplaats = "Nijlen";

console.log(`Hallo, ik ben ${voornaam} ${achternaam} en ik woon in ${woonplaats}.`)


// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.

const urenInEenDag = 24;
const dagenInEenJaar = 365;
let urenInEenJaar = urenInEenDag * dagenInEenJaar;

console.log(`er zijn ${urenInEenJaar} uren in een jaar.`)


// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.

const DecenniumDagen = 3650;
let DeceniumMinuten = DecenniumDagen * 60

console.log(`er zijn ${DeceniumMinuten} minuten in een decennium`);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.

const leeftijd = 22;
let leeftijdInDagen = leeftijd * dagenInEenJaar;
let leeftijdInSeconden = (((leeftijdInDagen * 24)*60)*60);
console.log(`ik ben ongeveer ${leeftijdInSeconden} seconden oud.`);


// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.

const leefTijdOef = 912000000;
let leeftijdOefOpl = Math.round((((leefTijdOef / 60)/60)/24)/365);
console.log(`wie ${leefTijdOef} seconden oud is, is ${leeftijdOefOpl} jaar`);


// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.

const basisInCm = 2;
const hoogteInCm = 3;
let oppervlakte = basisInCm * hoogteInCm;
let omtrek = (basisInCm*2)+(hoogteInCm*2);

console.log(`de oppervlakte is ${oppervlakte} cm².`);
console.log(`de omtrek is ${omtrek} cm.`);

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro

const koffie = 3.2;
let totaal = koffie * 3;

console.log(`javascript berekent ${totaal} euro`);
console.log(`bedrag is 9.60 euro `);


// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
let lengteZin = zin.length;
console.log(`${lengteZin}`);
//     Toon alleen het stuk "French artist" (slice).
// let FrenchArt = zin.slice(18, 31);
// console.log(`${FrenchArt}`);

let begin = zin.indexOf("French");
let einde = zin.indexOf("famous");
let stukjeZin = zin.slice(begin, einde);
console.log(`${stukjeZin}`)
//     Toon de zin met "famous" vervangen door "known".

console.log (`${zin.replace("famous", "known")}`)
//     Toon de zin in hoofdletters.
console.log(`${zin.toUpperCase()}`)
//     Toon of het woord "dance" in de zin staat.
console.log(`${zin.includes("dance")}`)

