class TEST {
  constructor(total) {
    this.total = total;
  }
}

class MAIN extends TEST {
  constructor(total, amount) {
    super(total);
    this.amount = amount;
  }

  fns(cutAmount) {
    console.log("Before total:", this.total);
    console.log("Before amount:", this.amount);

    this.total = this.total - cutAmount;
    this.amount = this.amount - cutAmount;

    console.log("After total:", this.total);
    console.log("After amount:", this.amount);
  }
}

const link = new MAIN(10000, 2000);

link.fns(1500);