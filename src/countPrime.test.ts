import { countPrimes } from './countPrime';

// การรัน test ผมจะใช้ 3 step ที่เคยได้เรียนมานั่นคือ 
// Arrange
// Act 
// Assert 

// ก็คือจะมี เตรียมตัวเเปร 
// ทำการ execution 
// เเล้วก็ดูผลลัพธ์ 

//เเต่จริงๆ case นี้ทำเเค่ บรรทัดเดียวก็ได้คับ ;-; 

describe('countPrimes TestCase', () => {
  it('should return 4 for n = 10', () => {
    const input = 10 ; 
    const output = 4;

    const result = countPrimes(input);

    expect(result).toBe(output);
  });

  it('should return 0 for n = 0', () => {
    const input = 0
    const output = 0

    const result = countPrimes(input)

    expect(result).toBe(output);
  });

  it('should return 0 for n = 1', () => {
    const input =1
    const output = 0

    const result = countPrimes(input)

    expect(result).toBe(output);
  });

  it('should return 25 for n = 100', () => {
    const input = 100
    const output = 25 

    const result = countPrimes(input)

    expect(result).toBe(output);
  });
});