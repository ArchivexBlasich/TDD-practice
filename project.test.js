import { describe, expect, it } from "@jest/globals";
import { capitalize } from "./capitalize";
import { reverseString } from "./reverseString";
import { calculator } from "./calculator";
import { caesarCipher } from "./caesarCipher";
import { analyzeArray } from "./analyzeArray";

describe("Testing Practice", () => {
  it("capitalize", () => {
    let tesCases = [
      {
        input: "hello world",
        expected: "Hello world",
      },
      {
        input: "odin project",
        expected: "Odin project",
      },
      {
        input: "fabricio",
        expected: "Fabricio",
      },
    ];

    tesCases.forEach((t) => expect(capitalize(t.input)).toEqual(t.expected));
  });

  it("reverse string", () => {
    let tesCases = [
      {
        input: "hello world",
        expected: "dlrow olleh",
      },
      {
        input: "odin project",
        expected: "tcejorp nido",
      },
      {
        input: "fabricio",
        expected: "oicirbaf",
      },
    ];

    tesCases.forEach((t) => expect(reverseString(t.input)).toEqual(t.expected));
  });

  describe("calculator", () => {
    it("addition", () => expect(calculator.add(5, 5)).toEqual(10));
    it("subtract", () => expect(calculator.subtract(5, 5)).toEqual(0));
    it("divide", () => expect(calculator.divide(5, 5)).toEqual(1));
    it("multiply", () => expect(calculator.multiply(5, 5)).toEqual(25));
  });

  it("caesar cipher", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });

  it("analyze array", () => {
    let testCase = {
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    };

    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual(testCase);
  });
});
