import { describe, expect, it } from "@jest/globals";
import { capitalize } from "./capitalize";
import { reverseString } from "./reverseString";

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
});
