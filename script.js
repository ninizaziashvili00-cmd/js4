//------------------------------- 1.რიცხვების გამოტანა 1-დან 20-ის ჩათვლით (for ლუპით)
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

//------------------------------- 1.რიცხვების გამოტანა 1-დან 20-ის ჩათვლით (while ლუპით)
let num = 1;
while (num <= 20) {
  console.log(num);
  num++;
}

//------------------------------- 2. ლუწი და კენტი რიცხვების გამოტანა 1-დან შეყვანილ რიცხვამდე
let limit = Number(prompt("შეიყვანეთ რიცხვი:"));

for (let i = 1; i <= limit; i++) {
  if (i % 2 === 0) {
    console.log(i + " - ლუწი");
  } else {
    console.log(i + " - კენტი");
  }
}

//--------------------------- 3. 1-დან შეყვანილ დადებით მთელ რიცხვამდე რიცხვების ჯამი
let n = Number(prompt("შეიყვანეთ დადებითი მთელი რიცხვი:"));

if (n <= 0 || isNaN(n)) {
  console.log("გთხოვთ, შეიყვანოთ 0-ზე მეტი რიცხვი.");
} else {
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  console.log("ჯამი:", sum);
}

//------------------------------- 4. შეყვანილი რიცხვის გამრავლების ტაბულა 1-დან 10-ის ჩათვლით
let baseNumber = Number(prompt("შეიყვანეთ რიცხვი გამრავლების ტაბულისთვის:"));

for (let i = 1; i <= 10; i++) {
  console.log(baseNumber + " x " + i + " = " + (baseNumber * i));
}

//------------------------------- 5. რიცხვის გამოცნობის თამაში (1-დან 100-ის ჩათვლით)
let secretNumber = Math.floor(Math.random() * 100) + 1;
let guess = Number(prompt("გამოიცანით რიცხვი 1-დან 100-ის ჩათვლით:"));

while (guess !== secretNumber) {
  if (isNaN(guess)) {
    console.log("შეიყვანეთ რიცხვი.");
  } else if (guess < secretNumber) {
    console.log("მეტია");
  } else {
    console.log("ნაკლებია");
  }

  guess = Number(prompt("სცადეთ თავიდან. შეიყვანეთ რიცხვი:"));
}

console.log("სწორია!");