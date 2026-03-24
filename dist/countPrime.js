"use strict";
// อันนี้หาคือ จากโจทย์คือการหา prime ที่เป็นจำนวนเฉพาะ ที่น้อยกว่าเลขที่ใส่มา นั่นคืิอ n ว่ามีทั้งหมดกี่ตัว 
Object.defineProperty(exports, "__esModule", { value: true });
exports.countPrimes = countPrimes;
function countPrimes(n) {
    if (n <= 2)
        return 0; //เพราะโจทย์ บอกว่า เอาเลขที่น้อยกว่า n เเสดงว่า ต้อง return 0 เนื่องจาก ไม่นับ 2 
    const isPrime = new Array(n).fill(true);
    isPrime[0] = false; //  เป็นตัวเริ่มต้นนั่นคือ 0 ไม่เป็นจำนวนเฉพาะ 
    isPrime[1] = false; //  เป็นตัวเริ่มต้นนั่นคือ 1 ไม่เป็นจำนวนเฉพาะ 
    // เเล้วอันนี้คือการ i^2 เพราะว่าถ้า i นั้นเป็นจำนวนเฉพาะ ก็จะเริ่มทำที่ i^2 เนื่องจาก เพราะตัวก่อนหน้าคือ composition
    // นั่นคือตัวประกอบ ถูกเคลียด้วย prime ที่ตัวเล็กกว่าไปเเล้ว
    for (let i = 2; i * i < n; i++) {
        if (isPrime[i]) { // อันนี้เช็คว่า ตัว i ปัจจุบันนั้นเป็น prime number หรือเปล่า ? ถูก mark ว่าเป็น false หรือยัง 
            for (let j = i * i; j < n; j += i) { // ก็เริ่มที่ i^2 เเล้วบวกด้วย prime ไปเรื่อยๆ 
                // นั่นได้ว่า หลังจากนี้จะเคลีย ตัวประกอบของ prime หลังจากนี้ 
                isPrime[j] = false;
            }
        }
    }
    let count = 0;
    for (let i = 2; i < n; i++) { // มานับว่ามันเป็น prime ไปเเล้วกี่ตัว อันที่ true คือ prime number 
        if (isPrime[i])
            count++;
    }
    return count; // return count นั่นคือ prime number ออกไป 
}
// ซึ่งได้ว่า เราจะไม่เช็คที่ จำนวนที่ < i^2 ; i = true นั่นคือ i เป็น prime number เพราะ prime ในลำดับที่ต่ำกว่า i ได้จัดการในส่วนของ multiples < i*i ที่ซ้ำกันในก่อนหน่าไปเเล้ว 
// เเล้วก็กรณีของ i = false นั่นคือ ไม่เป็น prime ก็จะไม่ทำ เพราะเเน่นอนว่ามันก็ ถ้า isPrime[i] = false แปลว่า i เคยถูก mark โดย prime ที่เล็กกว่าแล้ว
// เลยได้ว่า time complexity นั่น เลยเป็น O ( n log (log n))
console.log(countPrimes(10));
console.log(countPrimes(0));
console.log(countPrimes(1));
console.log(countPrimes(100));
