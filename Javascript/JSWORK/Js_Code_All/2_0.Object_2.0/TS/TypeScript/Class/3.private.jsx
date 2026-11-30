class MAIN {
  name: string;
  private age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  private showAge() {
    console.log(this.age);
  }

  public one() {
    this.showAge();
  }
}

const o = new MAIN('jugal', 100);

o.one();          // 100
//o.showAge();   // Error: private method