const { tambah } = require("../src/main");

describe("main", () => {
  test("tambah(1, 2) === 3", () => {
    expect(tambah(1, 2)).toBe(3);
  });

  test("tambah(-1, 1) === 0", () => {
    expect(tambah(-1, 1)).toBe(0);
  });
});
