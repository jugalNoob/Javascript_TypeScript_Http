5. Nested Object



let student: {
  name: string;
  address: {
    city: string;
    pin: number;
  };
} = {
  name: "Jugal",
  address: {
    city: "Jammu",
    pin: 180001
  }
};

console.log(student.address.city);

Output:

Jammu