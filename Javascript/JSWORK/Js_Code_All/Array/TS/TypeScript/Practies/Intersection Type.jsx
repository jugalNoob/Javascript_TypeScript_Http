type User = {
    name: string;
};

type Account = {
    email: string;
};

type UserAccount = User & Account;

const data: UserAccount = {
    name: "Jugal",
    email: "jugal@gmail.com"
};