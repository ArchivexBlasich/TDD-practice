const analyzeArray = (arr) => {
  let { average, min, max } = arr.reduce(
    (prev, cur) => {
      prev.average += cur;
      if (cur < prev.min) prev.min = cur;
      if (cur > prev.max) prev.max = cur;

      return prev;
    },
    {
      average: 0,
      min: arr[0],
      max: arr[0],
    }
  );

  return {
    average: average / arr.length,
    min,
    max,
    length: arr.length,
  };
};

export { analyzeArray };
