class errorPaymnet{
payment(){
    throw new Error('jugaal')
}
}

class UPIpayment extends errorPaymnet{
    payment(){
        console.log('my uip payment')
    }
}


class googlepayment extends errorPaymnet{
    payment(){
        console.log('my  google pay' )
    }
}


class STARTPAYMENT{

    constructor(start){

        this.start=start

    }


    pay(){
        this.start.payment()
    }
}

let link=new googlepayment()
let link1=new STARTPAYMENT(link)

link.payment()