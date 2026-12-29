function totalPrice(prices) {
  // เปลี่ยนจาก const เป็น let เพื่อให้สามารถเปลี่ยนค่าตัวแปร sum ในลูปได้
  let sum = 0;

  // เปลี่ยนจาก i <= prices.length เป็น i < prices.length เพื่อไม่ให้ลูปวนเกินตำแหน่งสุดท้ายของ array (ป้องกัน undefined และ NaN)
  for (let i = 0; i < prices.length; i++) {
    // ใช้ Number() แปลงค่าเป็นตัวเลขก่อนบวก เพื่อป้องกันกรณีข้อมูลที่ส่งเข้ามาเป็นข้อความ (string)
    sum = sum + Number(prices[i]);
  }
  return sum;
}

console.log(totalPrice([120, 80, 50]));       // ต้องได้ 250
console.log(totalPrice(["120", "80", "50"])); // ต้องได้ 250