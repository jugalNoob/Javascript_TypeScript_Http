Good — now let’s move this into a real backend auth middleware where map + filter + some + every are actually useful (this is the kind of thing interviewers like).

We’ll build a Node.js / Express-style middleware 👇

🔥 Scenario

You have:

Users with roles & permissions
Protected routes (admin, write, etc.)
Need to validate access
🧩 User Object (from DB / JWT)
req.user = {
  id: "123",
  roles: ["user"],
  permissions: ["read", "write"]
};

🎯 Goal

Create middleware:

Check authentication
Check permissions
Validate request data
🚀 1. Basic Auth Middleware
export const isAuthenticated = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
};

🚀 2. Permission Middleware (using every())

👉 “User must have ALL required permissions”

export const hasPermissions = (requiredPermissions) => {
  return (req, res, next) => {
    const userPermissions = req.user.permissions;

    const hasAccess = requiredPermissions.every(p =>
      userPermissions.includes(p)
    );

    if (!hasAccess) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
};

🚀 3. Alternative (using some())

👉 “User needs ANY one permission”

export const hasAnyPermission = (requiredPermissions) => {
  return (req, res, next) => {
    const userPermissions = req.user.permissions;

    const hasAccess = requiredPermissions.some(p =>
      userPermissions.includes(p)
    );

    if (!hasAccess) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
};

🚀 4. Role-based Middleware (using some())
export const hasRole = (roles) => {
  return (req, res, next) => {
    const userRoles = req.user.roles;

    const allowed = roles.some(role =>
      userRoles.includes(role)
    );

    if (!allowed) {
      return res.status(403).json({ error: "Access denied" });
    }

    next();
  };
};

🚀 5. Request Validation Middleware (using every())
export const validateBody = (requiredFields) => {
  return (req, res, next) => {
    const body = req.body;

    const isValid = requiredFields.every(field => body[field]);

    if (!isValid) {
      return res.status(400).json({ error: "Missing fields" });
    }

    next();
  };
};

🚀 6. Data Cleaning (using filter + map)

👉 Remove invalid permissions & normalize

export const normalizePermissions = (req, res, next) => {
  req.user.permissions = req.user.permissions
    .filter(Boolean)              // remove null/undefined
    .map(p => p.toLowerCase());   // normalize

  next();
};

🚀 7. Advanced Middleware (Combined Logic)
export const secureRoute = (requiredPermissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // clean permissions
    const permissions = req.user.permissions
      .filter(Boolean)
      .map(p => p.toLowerCase());

    // check access
    const hasAccess = requiredPermissions.every(p =>
      permissions.includes(p.toLowerCase())
    );

    if (!hasAccess) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
};

🧪 Usage in Routes
app.post(
  "/create-post",
  isAuthenticated,
  hasPermissions(["write"]),
  validateBody(["title", "content"]),
  (req, res) => {
    res.json({ message: "Post created" });
  }
);

🧠 What You Used Here

| Method   | Purpose                  |
| -------- | ------------------------ |
| every()  | ALL permissions required |
| some()   | ANY permission allowed   |
| filter() | clean invalid data       |
| map()    | normalize/transform      |


🔥 Real Interview Insight

If interviewer asks:

👉 “How would you design auth middleware?”

You say:

“I’d use every for strict permission checks, some for flexible access, and filter/map to sanitize and normalize user data before validation.”

⚡ Senior-Level Upgrade (Important)

In real systems:

Permissions come from JWT / Redis / DB
Middleware must be fast → use short-circuit (some/every)
Avoid heavy loops
🚀 Final Mental Model
Request → Auth check → Clean data → Permission check → Proceed


If you want next level 🔥