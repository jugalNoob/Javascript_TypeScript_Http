type User = {
    id: number;
    name: string;
};

const users: User[] = [...];

const userMap = users.reduce<Record<number, User>>(
    (acc, user) => {
        acc[user.id] = user;
        return acc;
    },
    {}
);