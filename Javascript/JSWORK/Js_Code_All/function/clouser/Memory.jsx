function test() {
    let x = 0;

    return {
        pules() {
            ++x;
            console.log(x);
        },
    };
}

let ui = test();

ui.pules(); // 1
ui.pules(); // 2
ui.pules(); // 3