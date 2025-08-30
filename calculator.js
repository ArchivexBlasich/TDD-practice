const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  divide: (a, b) => {
    if (b === 0) throw Error("Can't divide by 0");

    return a / b;
  },
  multiply: (a, b) => a * b,
};

export { calculator };
