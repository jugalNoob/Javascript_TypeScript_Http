const test=async()=>{
const controller=new AbortController()


const single=controller.signal


setTimeout(()=>{

  controller.abort()
},5000)

try {
      const [one , two]=await Promise.all([
  fetch(url1, { signal: controller.signal }),
  fetch(url2, { signal: controller.signal }),
  fetch(url3, { signal: controller.signal })
]);



const [user1 , user2]=await
 Promise.all
([one.json() , two.json()])

console.log(user1 , user2)
  } catch (error) {

    console.log(error.message)
  }

}


// Utility function to fetch and parse JSON in one step
const fetchJSON = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`❌ Failed to fetch: ${url} (Status ${res.status})`);
  }

  return res.json();
};

const Pro = async () => {
  try {
    // Run both requests in parallel
    const [users, posts] = await Promise.all([
      fetchJSON("https://jsonplaceholder.typicode.com/users"),
      fetchJSON("https://jsonplaceholder.typicode.com/todos")
    ]);

    console.log("👤 Users:", users);
    console.log("📝 Posts:", posts);

    // Example: combine both results
    const enrichedUsers = users.map(user => ({
      ...user,
      todos: posts.filter(todo => todo.userId === user.id)
    }));

    console.log("🔗 Users with Todos:", enrichedUsers);

  } catch (error) {
    console.error("❌ API Error:", error.message);
  } finally {
    console.log("✨ Done fetching data");
  }
};

Pro();



AbortController
      ↓
Create controller

controller.signal
      ↓
Attach to fetch

controller.abort()
      ↓
Cancel request