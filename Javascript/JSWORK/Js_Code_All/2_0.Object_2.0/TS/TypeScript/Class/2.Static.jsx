class TESTs {
  name: string;
  age: number;
  id: number;

  static id = 15255;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
    this.id = TESTs.id;
  }
}

const links = new TESTs('anku', 45);

console.log(links.id); // 15255
console.log(TESTs.id); // 15255
console.log(links)