let data = Date.now();
let data1 = data + 1000;

setTimeout(() => {
  let currentTime = Date.now();

  console.log('Start:', data);
  console.log('Target:', data1);
  console.log('Current:', currentTime);

  if (currentTime > data1) {
    console.log('One second has passed!');
  }
}, 2000);