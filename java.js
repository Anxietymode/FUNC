
// let num1 = Number(prompt("Birinchi sonni kiriting:"));
// let num2 = Number(prompt("Ikkinchi sonni kiriting:"));
// let num3 = Number(prompt("Uchinchi sonni kiriting:"));

// function topEngKattaIkkitasi(n1, n2, n3) {

//   if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
//     return "Iltimos, faqat son kiriting!";
//   }


//   let sonlar = [n1, n2, n3];
//   sonlar.sort((a, b) => a - b); 

  
//   let birinchiKatta = sonlar[2];
//   let ikkinchiKatta = sonlar[1];

//   return `Birinchi eng katta: ${birinchiKatta}, Ikkinchi eng katta: ${ikkinchiKatta}`;
// }


// alert(topEngKattaIkkitasi(num1, num2, num3));



// let num1 = Number(prompt("sonni kiriting:"));

// function toqYokiJuft(num) {
//   if (isNaN(num)) {
//     return "Iltimos, faqat son kiriting!";
//   }
//   if (num % 2 === 0) {
//     return `${num} juft son.`;
//   }
//   return `${num} toq son.`;

// }
// alert(toqYokiJuft(num1));


// function ketmaKetlik(n) {
//   let sonlar = [0, 1];

//   for (let i = 2; i < n ; i++) {
//     sonlar[i] = sonlar[i - 1] + sonlar[i - 2];
//   }
//   return sonlar.join(", ");
// }
// console.log(ketmaKetlik(9));



// function tasodifiySon() {
//   let son = Math.floor(Math.random() * 51); 
//   return `Tasodifiy son: ${son}`;
// }
// console.log(tasodifiySon());


// function kvadratIldiz(num) {
//   if (isNaN(num)) {
//     return "Iltimos, faqat son kiriting!";
//   } else if (num < 0) {
//     return "Manfiy sonning kvadrat ildizi mavjud emas!";
//   } else {
//     return `Sonning kvadrat ildizi: ${Math.sqrt(num)}`;
//   }
// }
// let num1 = Number(prompt("Sonni kiriting:"));
// console.log(kvadratIldiz(num1));


// function yigindi(n) {
//   if (isNaN(n) || n < 0) {
//     return "Iltimos, musbat son kiriting!";
//   } else {
//     let sum = 0;  
//     for (let i = 0; i <= n; i++) {
//       sum += i; 
//     } 
//     return `0 dan ${n} gacha bo‘lgan sonlarning yig‘indisi: ${sum}`;
//   }
// }
// let num1 = Number(prompt("Sonni kiriting:"));
// console.log(yigindi(num1));
// console.log(yigindi());


// function faktorial(n) {
//   if (isNaN(n) || n < 0) {
//     return ""; 
//   } else if (n === 0 || n === 1) {
//     return 1;
//   } else {
//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//       result *= i;
//     }
//     return `Sonning faktoriali: ${result}`;
//   }
// }
// let num1 = Number(prompt("Sonni kiriting:"));
// console.log(faktorial(num1));

// Berilgan so‘zni orqaga aylantiradigan funksiya yozing.
// function orqagaAylantir(soz) {
//   if (typeof soz !== "string") {
//     return "Iltimos, faqat matn kiriting!";
//   }
//   return soz.split("").reverse().join("");
// }
// let soz1 = prompt("So‘zni kiriting:");
// console.log(orqagaAylantir(soz1));

// function yoshGuruhlari(yosh) {
//   if (isNaN(yosh) || yosh < 0) {
//     return "Iltimos, musbat son kiriting!";
//   } else if (yosh <= 12) {
//     return "Bola";
//   }
//   else if (yosh <= 19) {
//     return "O'smir";
//   }     
//   else if (yosh <= 64) {
//     return "Katta";
//   } else {
//     return "Keksalar";
//   }
// }
// let yosh1 = Number(prompt("Yoshingizni kiriting:"));
// console.log(yoshGuruhlari(yosh1));


// function valyutaAylantir(miqdor, valyuta) {
//   if (isNaN(miqdor) || miqdor < 0) {
//     return "Iltimos, musbat son kiriting!";
//   } else if (valyuta === "USD") {
//     return `${miqdor} USD = ${miqdor * 10500} UZS`;
//   } else if (valyuta === "EUR") {
//     return `${miqdor} EUR = ${miqdor * 11500} UZS`;
//   } else if (valyuta === "RUB") {
//     return `${miqdor} RUB = ${miqdor * 150} UZS`;
//   } else {
//     return "Qo'llab-quvvatlanmaydigan valyuta!";
//   } 
// }
// let miqdor1 = Number(prompt("Miqdorni kiriting:"));
// let valyuta1 = prompt("Valyutani kiriting (USD, EUR, RUB):");
// console.log(valyutaAylantir(miqdor1, valyuta1));



function birinchiJuftRaqam(raqamlar) {
  if (!Array.isArray(raqamlar)) {
    return "Iltimos, raqamlar ketma-ketligini kiriting!";
  }
  for (let i = 0; i < raqamlar.length; i++) {
    if (isNaN(raqamlar[i])) {
      return "Iltimos, faqat sonlardan iborat ketma-ketlik kiriting!";
    }
    if (raqamlar[i] % 2 === 0) {
      return `Birinchi juft raqam: ${raqamlar[i]}`;
    }
  }
  return "Juft raqam topilmadi!";
}
let raqamlar1 = prompt("Raqamlar ketma-ketligini kiriting (vergul bilan ajrating):").split(",").map(Number);
console.log(birinchiJuftRaqam(raqamlar1));