# 4. Middleware Practice

## Problem Statement

Create a middleware that logs the request method, URL, and timestamp for every incoming request.

Use this middleware in the Express application.

**Skills Practiced:** Middleware creation and usage.

---

# 1. What is Middleware?

Middleware is a function that runs during the request-response cycle.

It receives:

```js
(req, res, next)
```

Where:

* `req` → Incoming request
* `res` → Response object
* `next` → Function used to pass control to the next middleware or route handler

Basic flow:

```text
Client
   ↓
Request
   ↓
Middleware
   ↓
Route
   ↓
Controller / Handler
   ↓
Response
```

---

# 2. What Are We Building?

We are creating a **logger middleware**.

For every incoming request, it should print:

```text
HTTP Method
URL
Timestamp
```

Example:

```text
GET / 2026-09-28T16:30:00.000Z
```

Another request:

```text
POST /register 2026-09-28T16:32:15.000Z
```

---

# 3. Why Do We Use Middleware?

Without middleware, we might have to write logging code separately inside every route.

For example:

```js
app.get("/", (req, res) => {
    console.log(req.method);
    res.send("Home");
});
```

And again:

```js
app.post("/users", (req, res) => {
    console.log(req.method);
    res.send("User created");
});
```

This creates duplicate code.

Instead, we can create one logger middleware:

```text
Request
   ↓
Logger Middleware
   ↓
Route
```

The same middleware can therefore handle logging for many routes.

---

# 4. Middleware Function

A basic middleware function looks like:

```js
const logger = (req, res, next) => {

    // middleware logic

    next();
};
```

### `req`

Contains information about the incoming request.

Examples:

```js
req.method
req.url
```

### `res`

Used to send a response to the client.

### `next()`

Passes control to the next middleware or route handler.

If middleware neither calls `next()` nor sends a response, the request can remain pending.

---

# 5. Information Used by Our Logger

## Request Method

```js
req.method
```

Examples:

```text
GET
POST
PUT
DELETE
```

## Request URL

```js
req.url
```

Examples:

```text
/
```

or:

```text
/users
```

## Timestamp

```js
new Date()
```

This gives the current date and time.

---

# 6. Project Structure

```text
04-middleware-practice/
│
├── middleware/
│   └── loggerMiddleware.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

`node_modules/` is also created locally but should not be committed to Git.

---

# 7. Implementation Plan

### Step 1

Create the Node.js project.

```bash
npm init -y
```

### Step 2

Install Express.

```bash
npm install express
```

### Step 3

Create the Express server.

```text
server.js
```

### Step 4

Create the middleware folder.

```text
middleware/
```

### Step 5

Create:

```text
loggerMiddleware.js
```

### Step 6

Create the logger middleware.

The middleware will:

1. Read `req.method`
2. Read `req.url`
3. Get the current timestamp
4. Print them
5. Call `next()`

### Step 7

Import the middleware into `server.js`.

### Step 8

Register it using:

```js
app.use(logger);
```

### Step 9

Start the server and send requests.

### Step 10

Check the terminal to verify that every request is logged.

---

# 8. Expected Request Flow

```text
Client
   │
   │ GET /
   ↓
Express Application
   │
   ↓
Logger Middleware
   │
   ├── req.method → GET
   ├── req.url → /
   └── new Date() → timestamp
   │
   ↓
next()
   │
   ↓
Route Handler
   │
   ↓
Response
```

---

# 9. Interview Cheat Sheet

### What is middleware?

Middleware is a function that executes during the Express request-response cycle and can modify the request/response, perform some logic, or pass control to the next handler.

### What are the parameters of middleware?

```js
(req, res, next)
```

### What is `next()`?

`next()` passes control to the next middleware or route handler.

### What happens if `next()` is not called?

If the middleware doesn't send a response either, the request can remain pending because Express has not been told to continue.

### How do you access the HTTP method?

```js
req.method
```

### How do you access the request URL?

```js
req.url
```

### How do you get the current timestamp?

```js
new Date()
```

### How do you apply middleware globally?

```js
app.use(logger);
```

This allows the middleware to run for incoming requests handled after that point in the middleware stack.

---

# 10. Important Interview Concept

Middleware order matters.

For example:

```js
app.use(logger);

app.get("/", (req, res) => {
    res.send("Server is running");
});
```

The request reaches the logger first and then the route.

Therefore:

```text
Request
   ↓
Logger
   ↓
Route
   ↓
Response
```

---

# 11. Real-World Uses of Middleware

Middleware is commonly used for:

* Logging
* Authentication
* Authorization
* Request validation
* Error handling
* Parsing request bodies
* Rate limiting
* Security checks
* Request tracing

Examples:

```text
Logger Middleware
Authentication Middleware
Validation Middleware
Route Handler
```

---

# 12. Security Note

Logging is useful for debugging and monitoring, but sensitive information such as passwords, authentication tokens, and private user data should not be logged unnecessarily.

---

# 13. Quick Revision

Remember:

```text
Middleware = function between request and response

(req, res, next)

req.method → HTTP method
req.url    → request URL
new Date() → timestamp
next()     → continue to next handler

app.use(logger) → register middleware
```

---

# 14. Interview Answer

If asked:

**"What is middleware in Express?"**

A good answer is:

> Middleware is a function that runs during the request-response cycle. It receives the request, response, and next function. It can perform tasks such as logging, authentication, validation, or request processing, and `next()` passes control to the next middleware or route handler.

---

# 15. Testing Checklist

After implementation, verify:

* [ ] Server starts successfully
* [ ] `GET /` works
* [ ] HTTP method is logged
* [ ] URL is logged
* [ ] Timestamp is logged
* [ ] `next()` allows the request to continue
* [ ] Middleware runs for every request
* [ ] No `node_modules` is committed to Git
* [ ] Code is committed and pushed to GitHub
