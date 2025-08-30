import {describe, expect, it} from '@jest/globals'
import { capitalize } from "./capitalize";

describe("Testing Practice", () => {
  it("capitalize", () => {
    let tesCases = [
      { 
        input: "hello world",
        expected: "Hello world"
       },
      { 
        input: "odin project" ,
        expected: "Odin project"
      },
      { 
        input: "fabricio",
        expected: "Fabricio"
       },
    ];

    tesCases.forEach((t) => expect(capitalize(t.input)).toEqual(t.expected));
  });
});
