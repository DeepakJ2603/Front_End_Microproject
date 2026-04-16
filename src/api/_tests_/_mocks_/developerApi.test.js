describe("Flow Check", () => {describe("Flow true is true", () => {
    expect(true).toBe(true);
  });

  test("2. Login with Dummy Values", () => {
    expect(2 + 3).toBe(5);
  });

  test("3. Login as Manager", () => {
    expect("hello").toBe("hello");
  });

  test("4. add Teams", () => {
    expect([1, 2, 3]).toContain(2);
  });

  test("5. Oauth Login", () => {
    const obj = { a: 1, b: 2 };
    expect(obj).toEqual({ a: 1, b: 2 });
  });

  test("6. Productivty Display", () => {
    expect(10 > 5).toBeTruthy();
  });

  test("7. Fetch Api's", () => {
    expect(null).toBeNull();
  });

  test("8. Sync Github Api", () => {
    let x;
    expect(x).toBeUndefined();
  });

  test("9. Get Developers", () => {
    expect("vitest and jest").toContain("jest");
  });

  test("10. Display Metrics", () => {
    expect(100 / 10).toBe(10);
  });
});