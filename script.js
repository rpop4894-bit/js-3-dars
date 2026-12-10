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

// function sliced(smth) {
//     return smth.trim().split(" ").join(" ")
// }
// console.log(sliced("                              salom java script                         "));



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

///////////////////////////////////////////// thirteen

// function Check(text) {
//     return text.startsWith("hello") && text.endsWith("bye")

// }
// console.log(Check("hello and bye"));

////////////////////////////////////////////////fourteen

// function str(gap) {
//     let sozlar = gap.split(" ")
//     let uzunni = ""
//     for (let soz of sozlar) {
//         if (soz.length > uzunni.length) {
//             uzunni = soz;
//         }
//     }
//     return uzunni
// }
// console.log(str("men JS o'rganvomman"));

/////////////////////////////////////////////////fifteen

// function onlyNumber(num) {
//     let answer = ""
//     for (let sign of num) {
//         if (sign >= 0 && sign <= 9) {
//             answer = answer + sign
//         }
//     }
//     return answer
// }
// console.log(onlyNumber("1a2b3c4d"));












////////////////////////////////////////////////////////////////////////////////////another HW ARRAY

// let array = [10, 30, 5]
// function yigindi(arr) {
//     let summa = 0
//     for (let yig of arr) {
//         summa = yig + summa
//     }
//     return summa
// }
// console.log(yigindi(array));

///////////////////////////////////////////////////////////second

// let array = [40, 100 , 50]
// function engKotta(arr) {
//  let son = arr[0]
//  for (let yig of arr) {
//     if (yig > son) {
//         son = yig
//     }
//  }
//      return son
// }
// console.log(engKotta(array));

///////////////////////////////////////////////////////third

// let array = [40, 100 , 50]
// function engKotta(arr) {
//  let son = arr[0]
//  for (let yig of arr) {
//     if (yig < son) {
//         son = yig
//     }
//  }
//      return son
// }
// console.log(engKotta(array));

//////////////////////////////////////////////////fourth

// let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// function juftSon(arr) {
//     let juft = []
//     for (let son of arr) {
//         if (son % 2 === 0) {
//             juft.push(son)
//         }
//     }
//     return juft
// }
// console.log(juftSon(array));

///////////////////////////////////////////////////fifth

// let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// function times(arr) {
//     let newey = []
//     for (let son of arr) {
//         newey.push(son * 2)
//     }
//     return newey
// }
// console.log(times(array));

////////////////////////////////////////////////////sixth

// let array = [1, 2, 2, 3, 4, 4, 5]
// function duplicate(arr) {
//     let dup = []
//     for (let son of arr) {
//         if (dup.includes(son) === false) {
//             dup.push(son)
//         }
//     }
//     return dup
// }
// console.log(duplicate(array));

///////////////////////////////////////////////////////seventh

// let array = ["hello", "bye", "wsp", "sup"]
// function check(arr) {
//     return arr.includes("hello")
// }
// console.log(check(array));

///////////////////////////////////////////////////eight

// let array = [1, 2, 3, 4, 5]
// function reverse(arr) {
//     return arr.reverse()
// }
// console.log(reverse(array));

////////////////////////////////////////////////nineght

// let array = [1, 2, 3, 4, 5]
// function musbat(arr) {
//     let count = 0
//     for(let son of arr) {
//       if (son > 0) {
//         count = count + 1

//       }
//     }
//     return count
// }
// console.log(musbat(array));

///////////////////////////////////////////////tenth



//////////////////////////////////////eleventh

// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6]
// let array = arr1.concat(arr2)
// console.log(array);

////////////////////////////////////twelve

// let array = [NaN, "", 0, false, true, "hello"]
// function falsy(arr) {
//     let truthy = []
//     for (let el of arr) {
//         if (el) {
//             truthy.push(el)
//         }
//     }
//     return truthy
// }
// console.log(falsy(array));

//////////////////////////////////////thirteen
// let array = [0, 50, 20, 80, 30]
// function ikkinchiEngKatta(arr) {
//     let birinchi = arr[0];
//     for (let son of arr) {
//         if (son > birinchi) {
//             birinchi = son;
//         }
//     }
//     let boshqaSonlar = [];
//     for (let son of arr) {
//         if (son !== birinchi) {
//             boshqaSonlar.push(son);
//         }
//     }
//     let ikkinchi = boshqaSonlar[0];
//     for (let son of boshqaSonlar) {
//         if (son > ikkinchi) {
//             ikkinchi = son;
//         }
//     }
//     return ikkinchi;
// }
// console.log(ikkinchiEngKatta(array));

///////////////////////////////////////fouteen
// let array = [1, 2, 3, 4, 5]
// function bolaklash(arr, size) {
//     let natija = [];
//     for (let i = 0; i < arr.length; i = i + size) {
//         let bolak = arr.slice(i, i + size);
//         natija.push(bolak);
//     }
//     return natija;
// }
// console.log(bolaklash(array, 2));

////////////////////////////////////////fifteen
let array = [1, [2, [3, 4]], 5]
function tekislash(arr) {
    return arr.flat(Infinity);
}

console.log(tekislash(array));
