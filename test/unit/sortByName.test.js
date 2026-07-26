const sorting = require("../../app");

describe("Books names test suite", () => {
  test("Book names should be sorted in ascending order", () => {
    const input = [
      "48 законов власти",
      "33 стратегии войны",
      "24 закона обольщения"
    ];

    const expected = [
      "24 закона обольщения",
      "33 стратегии войны",
      "48 законов власти"
    ];

    expect(sorting.sortByName(input)).toEqual(expected);
  });

  test("Should keep equal names", () => {
    const input = [
      "24 закона обольщения",
      "24 закона обольщения"
    ];

    expect(sorting.sortByName(input)).toEqual([
      "24 закона обольщения",
      "24 закона обольщения"
    ]);
  });


  test("Books names with same values should stay unchanged", () => {
    const input = [
      "Властелин Колец",
      "Гарри Поттер",
      "Гарри Поттер"
    ];
    const expected = [
      "Властелин Колец", 
      "Гарри Поттер", 
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});