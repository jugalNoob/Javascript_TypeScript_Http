
type User = {
  name: string;
  email: string;
};

type Main = Partial<User>;

async function Tests(): Promise<Main[]> {
  const first = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (!first.ok) {
    throw new Error(`API Error: ${first.status}`);
  }

  const sec: User[] = await first.json();

  console.log(sec);

  return sec;
}

Tests()
  .then((data) => console.log("Users:", data))
  .catch((error: unknown) => console.error(error));
