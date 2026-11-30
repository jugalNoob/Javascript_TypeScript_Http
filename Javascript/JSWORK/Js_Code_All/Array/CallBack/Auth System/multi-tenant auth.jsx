Alright — now we’re stepping into real system design (FAANG-level).
This is how companies design multi-tenant authentication + authorization 👇

🔥 What is Multi-Tenant Auth?
👉 One system serves multiple organizations (tenants)
Example:


Slack → multiple workspaces


Shopify → multiple stores


SaaS product → multiple companies



🧩 Core Problem
You must ensure:
✅ Users only access their tenant data
✅ Permissions are scoped per tenant
✅ System is scalable + secure

🏗️ High-Level Architecture
Client (Web/Mobile)
        │
        ▼
API Gateway / Load Balancer
        │
        ▼
Auth Service (JWT Issuer)
        │
        ▼
Application Services (Node.js APIs)
        │
        ▼
Database (Tenant-aware)
        │
        ▼
Cache (Redis)


🔥 Key Concepts (MUST KNOW)

1. Tenant Identification
Every request must include:
tenantId

Ways to pass:


Subdomain → company1.app.com


Header → x-tenant-id


JWT token (BEST)



2. JWT Structure (VERY IMPORTANT)
{
  "userId": "u123",
  "tenantId": "t456",
  "roles": ["admin"],
  "permissions": ["read", "write"],
  "exp": 1712345678
}

👉 This is the core of multi-tenant auth

🚀 Auth Flow (Step-by-Step)

🔑 Step 1: Login
POST /login



Validate user


Check tenant membership



🔐 Step 2: Issue JWT
const token = jwt.sign({
  userId: user.id,
  tenantId: user.tenantId,
  roles: user.roles,
  permissions: user.permissions
}, SECRET);


📡 Step 3: Request Flow
Client → API → Middleware → Business Logic


🔥 Core Middleware (FAANG LEVEL)

🚀 1. Authenticate + Extract Tenant
export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "No token" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);

    req.user = decoded;
    req.tenantId = decoded.tenantId;

    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};


🚀 2. Tenant Isolation Middleware
👉 CRITICAL (most important in system design)


export const enforceTenant = (req, res, next) => {
  const requestedTenant = req.headers["x-tenant-id"];

  if (requestedTenant && requestedTenant !== req.tenantId) {
    return res.status(403).json({ error: "Tenant mismatch" });
  }

  next();
};


🚀 3. Permission Check (using every())
export const requirePermissions = (required) => {
  return (req, res, next) => {
    const userPerms = req.user.permissions;

    const allowed = required.every(p =>
      userPerms.includes(p)
    );

    if (!allowed) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
};


🗄️ Database Design (VERY IMPORTANT)

Option 1: Shared DB (Most Common)
users: {
  id,
  tenantId,
  name
}

orders: {
  id,
  tenantId,
  amount
}

👉 Every query MUST include:
db.orders.find({ tenantId: req.tenantId });


❌ Biggest Mistake
// DANGEROUS ❌
db.orders.find({});

👉 Data leak across tenants 😱

✅ Correct
db.orders.find({ tenantId: req.tenantId });


🚀 Redis Caching (Tenant-Aware)
const cacheKey = `tenant:${tenantId}:user:${userId}`;

👉 Prevent cross-tenant cache leaks

🔥 Advanced: Role + Permission Model

Example
roles = {
  admin: ["read", "write", "delete"],
  user: ["read"]
};


Build permissions using reduce()
const permissions = user.roles.reduce((acc, role) => {
  return acc.concat(rolePermissions[role] || []);
}, []);


🔥 Multi-Tenant API Example
app.get(
  "/orders",
  authenticate,
  enforceTenant,
  requirePermissions(["read"]),
  async (req, res) => {

    const orders = await Order.find({
      tenantId: req.tenantId
    });

    res.json(orders);
  }
);


🚀 Scaling (FAANG Thinking)

1. Sharding by tenantId
shardKey = tenantId

👉 Keeps tenant data together

2. Kafka Events (Tenant-Aware)
{
  tenantId,
  eventType,
  payload
}


3. Rate Limiting
key = `tenant:${tenantId}:rate-limit`


🔥 Security Considerations (CRITICAL)

🚨 1. Never trust client tenantId
Always verify from JWT

🚨 2. Always enforce tenant in DB query

🚨 3. Prevent horizontal privilege escalation

🚨 4. Use short-circuit checks
some() / every()


🧠 Final Mental Model
JWT → extract tenant → enforce tenant → check permissions → query with tenantId


⚡ Interview Answer (Gold)
If interviewer asks:
👉 “How do you design multi-tenant auth?”
You say:

“I embed tenantId in JWT, enforce tenant isolation in middleware, scope all DB queries by tenantId, and use role-permission mapping with efficient checks like every() and some().”