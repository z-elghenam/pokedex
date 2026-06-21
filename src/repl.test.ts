import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "  leading and trailing  ",
    expected: ["leading", "and", "trailing"],
  },
  {
    input: "single",
    expected: ["single"],
  },
  {
    input: "   multiple    spaces   between   words   ",
    expected: ["multiple", "spaces", "between", "words"],
  },
  {
    input: "MIXED Case TeSt",
    expected: ["mixed", "case", "test"],
  },
  {
    input: "",
    expected: [],
  },
  {
    input: "   ",
    expected: [],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
