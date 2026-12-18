const { tambah, kurang, kali } = require("../src/main");

describe("main", () => {
  test("tambah(1, 2) === 3", () => {
    expect(tambah(1, 2)).toBe(3);
  });

  test("tambah(-1, 1) === 0", () => {
    expect(tambah(-1, 1)).toBe(0);
  });

  test("kurang(5, 3) === 2", () => {
    expect(kurang(5, 3)).toBe(2);
  });

  test("kurang(3, 5) === -2", () => {
    expect(kurang(3, 5)).toBe(-2);
  });

  test("kali(2, 3) === 6", () => {
    expect(kali(2, 3)).toBe(6);
  });

  test("kali(-2, 3) === -6", () => {
    expect(kali(-2, 3)).toBe(-6);
  });
});
