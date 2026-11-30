async function test() {

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log("hi hello");
      resolve();
    }, 2000);
  });

}

test();


await new Promise(resolve => setTimeout(resolve, 2000));

