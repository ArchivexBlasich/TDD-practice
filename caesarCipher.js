const caesarCipher = (str, shiftFactor) => {
  return shiftStr(str, shiftFactor);
};

const shiftStr = (str, shiftFactor) => {
  const lowercaseAlphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];
  const uppercaseAlphabet = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
  ];

  let shiftedArr = [...str].map((char) => {
    if (lowercaseAlphabet.includes(char)) return shiftChar(char, shiftFactor);
    if (uppercaseAlphabet.includes(char))
      return shiftChar(char, shiftFactor, false);
    
    return char;
  });

  return shiftedArr.join("");
};

const shiftChar = (char, shiftFactor, isLower = true) => {
  let c = char.charCodeAt();
  const LOWER_SHIFT = 97;
  const UPPER_SHIFT = 65;
  const numberOfLetters = 26;

  c = c - (isLower ? LOWER_SHIFT : UPPER_SHIFT);
  c = (c + shiftFactor) % numberOfLetters;
  c = c + (isLower ? LOWER_SHIFT : UPPER_SHIFT);

  return String.fromCodePoint(c);
};

export { caesarCipher };
