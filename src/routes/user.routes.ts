import { Hono } from "hono";

const user = new Hono()

user.get('/homefeed', (c) => {
  c.status(200)
  const message = c.html("<h1>Hello From HomeFeed</h1>")
  return message
})

user.post('/register', async (c) => {
  try {
    const body = await c.req.json();
    console.log('Incoming User DATA:', body);

    if (!body.name || !body.password || !body.email) {
      return c.json(
        { message: "Error occurred: please fill out all required information." },
        400
      );
    }

    // Success case
    return c.json(
      { message: "User registered successfully", data: body },
      201
    );

  } catch (e: any) {
    console.error("Registration Error:", e.message);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});


// 🔍 Get User by ID
user.get("/:id", (c) => {
  const id = c.req.param("id");
  return c.json({ message: `Fetched user with ID: ${id}` }, 200);
});

// ✏️ Update User by ID
user.put("/:id", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  console.log("Updating user:", id, "with data:", body);
  return c.json({ message: `User ${id} updated successfully`, data: body }, 202);
});

// ❌ Delete User by ID
user.delete("/:id", (c) => {
  const id = c.req.param("id");
  console.log("Deleting user:", id);
  return c.json({ message: `User ${id} deleted successfully` }, 204);
});

export default user;