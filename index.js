require("dotenv").config();
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("fullstackDB");
    const users = db.collection("users");

    // Clear old data
    await users.deleteMany({});

    // Insert names (Srinanthini is one full name)
    await users.insertMany([
      { name: "Siva", role: "student" },
      { name: "Sonia", role: "student" },
      { name: "Srinanthini", role: "student" },
      { name: "Nila", role: "student" }
    ]);

    // Fetch and display
    const allUsers = await users.find().toArray();
    console.log("Users:", allUsers);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

// Run the function
run();
