
const test = (): Promise<number> =>
  new Promise<number>((resolve, reject) => {
    const num: number = 18;

    if (num > 17) {
      resolve(num);
    } else {
      reject(new Error("Number must be greater than 17"));
    }
  });

test()
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((err: Error) => {
    console.log("Error:", err.message);
  });
