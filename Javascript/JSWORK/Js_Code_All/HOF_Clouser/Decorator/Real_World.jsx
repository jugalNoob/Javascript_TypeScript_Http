1️⃣ Express Middleware (Web API)

In Node.js + Express, every middleware is essentially a decorator for request handlers.

Original route (without decorator)
app.get('/profile', (req, res) => {
  res.send('User profile')
})

Add logging + auth using decorator
function requireAuth(fn) {
  return function(req, res, next) {
    if (!req.user) return res.status(401).send('Unauthorized')
    return fn(req, res, next)
  }
}

function logRoute(fn) {
  return function(req, res, next) {
    console.log(`[LOG] ${req.method} ${req.url}`)
    return fn(req, res, next)
  }
}

// Original handler
function getProfile(req, res) {
  res.send(`Hello ${req.user.name}`)
}

// Decorated route
app.get('/profile', requireAuth(logRoute(getProfile)))


✅ Benefits:

getProfile stays clean

Logging & auth can be reused for other routes

Behavior added dynamically

2️⃣ Error Handling / API Response Decorator
Without decorator
async function getUser(req, res) {
  try {
    const user = await db.findUser(req.params.id)
    res.json(user)
  } catch (err) {
    res.status(500).send(err.message)
  }
}

With decorator
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}

app.get('/user/:id', asyncHandler(async (req, res) => {
  const user = await db.findUser(req.params.id)
  res.json(user)
}))


✅ Benefits:

No repetitive try/catch in every route

Cleaner, reusable code

Classic decorator pattern

3️⃣ React Higher-Order Components (HOC)

HOCs in React are function decorators for components.

function withAuth(Component) {
  return function WrappedComponent(props) {
    if (!props.user) return <div>Login required</div>
    return <Component {...props} />
  }
}

// Original component
function Dashboard({ user }) {
  return <h1>Welcome {user.name}</h1>
}

// Decorated component
const ProtectedDashboard = withAuth(Dashboard)


✅ Benefits:

Dashboard stays clean

Auth behavior added dynamically

Reusable for other components

4️⃣ Axios Request Interceptors (HTTP Client)
import axios from 'axios'

const api = axios.create()

// Decorator: Add auth token
api.interceptors.request.use(config => {
  config.headers['Authorization'] = 'Bearer ' + localStorage.getItem('token')
  return config
})

// Decorator: Handle errors
api.interceptors.response.use(
  res => res,
  err => {
    console.error('API Error:', err)
    return Promise.reject(err)
  }
)


✅ Benefits:

All HTTP calls automatically wrapped

No repetitive code

Centralized behavior → classic decorator pattern

🔑 Key Takeaways for Real Projects

Decorator = wrap + extend behavior without modifying original code

Works for:

Functions ✅

Class methods ✅

React components ✅

Routes / HTTP requests ✅

Makes code clean, reusable, and maintainable