let correctPassword = "admin123";
let attempts = 0;
let log = 0;
let input;

do {
  input = prompt("Nhập mật khẩu:");

  if (input === correctPassword) {
    console.log("Đăng nhập thành công");
    log = 1;
    break;
  } else {
    attempts++;
    console.log("Mật khẩu sai");
  }
} while (attempts < 3);

if (attempts === 3 && input !== correctPassword) {
  console.log("Hệ thống bị khóa");
}

if (log === 1) {
  while (true) {
    let choice = Number(
      prompt(
        "MENU\n" +
          "1. Nhập lô sách mới\n" +
          "2. Vẽ sơ đồ kệ sách\n" +
          "3. Thoát\n" +
          "Chọn chức năng:",
      ),
    );
    if (choice === 1) {
      let Amount = Number(prompt("Bạn muốn nhập bao nhiêu sách"));
      let totalmoney = 0;

      for (let book = 1; book <= Amount; book++) {
        let price = Number(prompt(`Nhập giá tiền cuốn sách thứ ${book}`));

        if (price <= 0) {
          console.log("Giá tiền không hợp lệ, bỏ qua cuốn này");
          continue;
        }

        totalmoney += price;
      }

      console.log("Tổng giá trị nhập kho đợt này là: " + totalmoney);
    } else if (choice === 2) {
      for (let khu = 1; khu <= 3; khu++) {
        for (let ke = 1; ke <= 5; ke++) {
          console.log(`Khu vực ${khu} - Kệ ${ke}`);
        }
      }
    } else if (choice === 3) {
      console.log("Hẹn gặp lại!");
      break;
    } else {
      console.log("Chức năng không hợp lệ");
    }
  }
}
