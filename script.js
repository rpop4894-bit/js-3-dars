// let son = 0;

// if (son > 0) {
//     console.log("bu musbat son");

// }
// else if (son < 0) {
//     console.log("bu atrical son");

// }
// else {

//     console.log("bu nol");

// }



////////////////////////////////////////////////////////////////////////////////// second 


// let yosh = 18;

// if (yosh >= 100) {
//     console.log("Iltimos, to'g'ri yosh kiriting");
// }
// else if (yosh >= 18) {
//     console.log("Tizimga xush kelibsiz!");
// }
// else {
//     console.log("Sizga kirish taqiqlangan");
// }


///////////////////////////////////////////////////////////////////////////  third

// let ost = 10;

// if (ost % 2 == 0) {
//     console.log("juft son");
// }
// else {
//     console.log("toq son");

// }

///////////////////////////////////////////////////////////////////////  fourth

// let a = 10;
// let b = 20;
// if (a > b) {
//     console.log(a);
// }
// else if (a < b ) {
//     console.log(b);
// }
// else {
//     console.log("Sonlar teng");

// }

//////////////////////////////////////////////////////////////////////  fifth

// let ball = 85;

// if (ball >= 90) {
//     console.log("A baho");
// }
// else if (ball >= 80 && ball <= 89) {
//     console.log("B baho");
// }
// else if (ball >= 70 && ball <= 79) {
//     console.log("C baho");
// }
// else {
//     console.log("Imtihondan o'ta olmadingiz");
// }

///////////////////////////////////////////////////////////////// sixth

// let kun = "shanba"

// if (kun == "shanba" || kun == "yakshanba") {
//     console.log("Bugun dam olish kuni!");
// }
// else {
//     console.log("Bugun ish kuni");

// }

//////////////////////////////////////////////////////////////////seven

// let c = 5

// if (c >=10 && c <= 50) {
//     console.log("Son to'g'ri oraliqda joylashgan");
// }
// else {
//     console.log("Son oraliqdan tashqarida");

// }

//////////////////////////////////////////////////////////eight

// let summa = 120000
// if (summa >= 100000) {
//     console.log("sizdan 108 000 sum bo'ladi");
// }
// else {
//     console.log("sizdan 120000 bo'ladi");
// }


////////////////////////////////////////////////////////////nineght

// let ism = "Fayozbek"

// if (ism) {
//     console.log("Salom, " + ism +"!");

// }
// else {
//     console.log("Iltimos, ismingizni kiriting");

// }

///////////////////////////////////////////////////////////tenth

// let yomgirYogyapti = true

// console.log(yomgirYogyapti ? "soyabon oling" : "soyabon shart emas");





///////////////////////////////////////////////////////////////////////////////////////////////////////SECOND HW

// function sayHello(ism) {
//     console.log("salom " + ism + "!");

// }
// sayHello("Fayozbek")


/////////////////////////////////////////////////////////////////////////////second


// function addNumber(a, b) {
//     return a + b;
// }
// let natija = addNumber(14, 56)
// console.log(natija);



/////////////////////////////////////////////////////////////////////////////////////third

// function doubleNumber(n) {
//     return n * 2;

// }
// console.log(doubleNumber(10));


////////////////////////////////////////////////////////////////////////////////////fourth

// function isEven(n){
//     return n % 2 === 0;
// }

// console.log(isEven(5));
// console.log(isEven(10));

//////////////////////////////////////////////////fifth

// function findMax(a, b) {
//     return Math.max(a, b)
// }
// let max = findMax(15, 20)
// console.log(max);

///////////////////////////////////////////////////////////sixth

// function getFullName(firstName, lastName) {
//     return `${firstName} ${lastName}` ;
// }

// console.log(getFullName("Fayozbek", "Abdukosimov"));

/////////////////////////////////////////////////////////////seventh

// function canDrive(age) {
//     return age >= 18;
// }
// console.log(canDrive(18));
// console.log(canDrive(15));

/////////////////////////////////////////////////////eight

// function isPositive(n) {
//     return n > 0;
// }
// console.log(isPositive(10));
// console.log(isPositive(-1));

////////////////////////////////////////////////////nineght

// function squarePerimeter(side) {
//   return side * 4;
// }
// console.log(squarePerimeter(5));  
// console.log(squarePerimeter(10));

//////////////////////////////////////////////////tenth

// function isZero(n) {
//     return n == 0
// }
// console.log(isZero(0));
// console.log(isZero(10));

///////////////////////////////////////////eleventh

// function checkLength(word) {
// return word.length;
// }

// console.log(checkLength("Fayozbek"));

///////////////////////////////////////////twelve

// function numberToString(n) {
//     return String(n)
// }

// console.log( typeof numberToString(123));

///////////////////////////////////////////////////////thirty

// let subtract = (a, b) => (a - b)
// console.log(subtract(10, 4));

///////////////////////////////////////////////////fourthy

// function sumThree(a, b, c) {
//     return a + b + c
// }
// console.log(sumThree(5, 5, 5));

/////////////////////////////////////////fifthy

// function checkWeather(temp) {
//     if (temp > 20) {
//         return "issiq"
//     }
//     else {
//         return "salqin"
//     }
// }
// console.log(checkWeather(25));
// console.log(checkWeather(10));

////////////////////////////////////////////////////////////////////////////////////third-fourth HW (30 ex.)

// function satrUzunligi(satr) {
//     return satr.length;
// }
// console.log(satrUzunligi("Fayozbek"));

///////////////////////////////////////////////////second

// function satrUppercase(satr) {
//     return satr.toUpperCase()
// }
// console.log(satrUppercase("Fayozbek"));

///////////////////////////////////////////////////third

// function satrLowercase(satr) {
//     return satr.toLowerCase()
// }
// console.log(satrLowercase("FAYOZBEK"));

//////////////////////////////////////////////////fourth

// function Corection(soz) {
//     let birinchiHarf = soz[0].toUpperCase();
//     let qolganHarflar = soz.slice(1).toLowerCase();

//     return birinchiHarf + qolganHarflar;
// }
// console.log(Corection("sALoM"));

///////////////////////////////////////////////fifth

// function teskariSatr(satr) {
//     let harflar = [...satr];
//     let teskari = harflar.reverse();
//     let natija = teskari.join("");

//     return natija;
// }

// console.log(teskariSatr("javascript"));

//////////////////////////////////////////////////////////sixth

// function palindrommi(satr) {
//     let kichikSatr = satr.toLowerCase();              
//     let teskari = [...kichikSatr].reverse().join(""); 

//     return kichikSatr === teskari;                   
// }

// console.log(palindrommi("Fayozbek")); 

////////////////////////////////////////////////////////seventh

// function unlilarniSanash(satr) {
//     let kichik = satr.toLowerCase().replaceAll("o'", "ö");
//     let unlilar = "aeiouö";
//     let sanoq = 0;

//     for (let harf of kichik) {
//         if (unlilar.includes(harf)) {
//             sanoq++;
//         }
//     }
//     return sanoq;
// }

// console.log(unlilarniSanash("O'zbekiston"));


////////////////////////////////////////////eight

// function belgiSoni(satr, belgi) {
//     let kichikSatr = satr.toLowerCase();
//     let kichikBelgi = belgi.toLowerCase();
//     let sanoq = 0;

//     for (let harf of kichikSatr) {
//         if (harf === kichikBelgi) {
//             sanoq++;
//         }
//     }
//     return sanoq;
// }

// console.log(belgiSoni("JavaScript", "a"));

////////////////////////////////////////////////////nineght

// function sliced() {

// }


/////////////////////////////////////////////////tenth

// function str(sentence) {
//     return sentence.split(" ").length
// }
// console.log(str("bugun sovuq kun boldi"));

////////////////////////////////////////////////////eleventh
// let maxLength = 6;
// function str(sentence) {
// if (sentence.length <= maxLength) {
//     return sentence

// }
//     return sentence.slice(0, maxLength + 1) + "..."
// }
// console.log(str("Good Morning"));

///////////////////////////////////////////////twelve

// function str(sentence) {
//     let gap = sentence.split(" ");
//     console.log(gap);
    

//     for(let el of gap){
//        return el === "javascript" ? el.replace("javascript", "js"): el
//     }
// }

// console.log(str("javascript bu kod"));

////////////////////////////////////////
