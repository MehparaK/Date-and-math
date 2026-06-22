// let tarixInput = prompt("Tarixi daxil edin");
// let today = new Date(tarixInput);
// let salaryDay = new Date(today.getFullYear(), today.getMonth(), 15);
// let weekDay = salaryDay.getDay();
// if (weekDay === 6) {
//     salaryDay.setDate(salaryDay.getDate() - 1);
//   alert("Ayın 15-i Şənbə gününə düşür! Maaş 5-ci gün veriləcək: " + salaryDay.toLocaleDateString('az-AZ'));
  
// } else if (weekDay === 7) {
//   salaryDay.setDate(salaryDay.getDate() - 0);
//   alert("Ayın 15-i Bazar gününə düşür! Maaş 5-ci gün  veriləcək: " + salaryDay.toLocaleDateString('az-AZ'))
// }
// else{
//     alert("Maaş günü: " + salaryDay.toLocaleDateString('az-AZ'))
// }

let input1tarix = prompt("Birinci tarixi daxil edin (məsələn: 2026-06-01):");
let input2tarix = prompt("Ikinci tarixi daxil edin (məsələn: 2026-06-01):");
let tarix1 = new Date(input1tarix);
let tarix2 = new Date(input2tarix);
let ferq = Math.abs(tarix2 - tarix1);
let msCount = 1000 * 60 * 60 * 24;
let count = Math.floor(ferq / msCount);
console.log(count);
