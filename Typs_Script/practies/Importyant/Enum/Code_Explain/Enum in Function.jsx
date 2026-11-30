Enum in Function
enum Color {

    Red = "RED",

    Blue = "BLUE",

    Green = "GREEN"
}

function paint(color: Color) {

    console.log(color);
}

paint(Color.Blue);

Output

BLUE

Wrong

paint("Yellow");

❌ Error

Because "Yellow" is not in the enum.