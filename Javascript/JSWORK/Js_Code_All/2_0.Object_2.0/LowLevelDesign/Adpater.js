class ErrorPayment {
    payment() {
        throw new Error("Payment method not implemented");
    }
}

class UPIPayment extends ErrorPayment {
    payment() {
        console.log("My UPI payment");
    }
}

class GooglePayment extends ErrorPayment {
    payment() {
        console.log("My Google Pay");
    }
}


// Adapter
class STARTPAYMENT {
    constructor(start) {
        this.start = start;
    }

    pay() {
        this.start.payment();
    }
}


// Third-party code
class THIRED {
    constructor(api) {
        this.api = api;
    }

    thiredapi() {
        this.api.pay();
    }
}


let link = new UPIPayment();

let adapter = new STARTPAYMENT(link);

let thirdParty = new THIRED(adapter);

thirdParty.thiredapi();