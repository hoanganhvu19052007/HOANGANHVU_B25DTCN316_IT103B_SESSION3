// console.log(`Hello World `);

// for (let i = 0, j = 0; i < 10; ) {
//   console.log(`Hello diệu lần thứ ${i}`);
//   i++;
// }

// let number = 0;
// while (number <= 10) {
//   if (number % 2 == 0);
//   console.log(` ${number} Số chẵn là`);
// }

let pass;
let count = 0;

while (pass !== "123") {
  pass = prompt(` Nhập vào mật khẩu của bạn`);
  console.log(` Bạn đã nhập mật khẩu sai`);
  count++;
  if (count == 3) {
    break;
  }
}
console.log(count);
if (count == 3) {
  console.log(` Hết cứu`);
} else {
  console.log(` Bạn đã nhập đúng`);
}
