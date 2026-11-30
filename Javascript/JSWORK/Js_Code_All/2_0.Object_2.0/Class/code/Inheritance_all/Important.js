class TEST {
    constructor(total) {
        this.total = total;
    }
}

class SECOND extends TEST {

    constructor(name, total, amount) {
        super(total);

        this.name = name;
        this.amount = amount;
    }

    sendMoney() {
        console.log(this.total - this.amount);
    }
}

let link1 = new SECOND("xxx", 10000, 1000);

console.log(link1);

link1.sendMoney();