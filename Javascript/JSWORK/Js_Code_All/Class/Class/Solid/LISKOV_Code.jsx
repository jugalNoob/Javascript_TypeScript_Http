class Balance {
    payment() {
        throw new Error("payment() must be implemented");
    }
}

class UPI extends Balance {
    payment() {
        console.log("UPI:", 10000);
    }
}

class GooglePay extends Balance {
    payment() {
        console.log("GooglePay:", 10000);
    }
}

class StartPayment {
    constructor(main) {
        this.main = main;
    }

    userInfo() {
        this.main.payment();
    }
}

let link = new GooglePay();
let us = new StartPayment(link);

us.userInfo();