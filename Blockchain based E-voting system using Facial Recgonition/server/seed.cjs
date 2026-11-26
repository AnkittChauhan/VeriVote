const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/e_voting_system";

async function seed() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB at:", MONGO_URL);

  const db = mongoose.connection.db;

  // Clear existing
  await db.collection("candidates").deleteMany({});
  await db.collection("elections").deleteMany({});
  await db.collection("users").deleteMany({});

  // Insert Candidates
  await db.collection("candidates").insertMany([
    {
      username: "alice_johnson",
      firstName: "Alice",
      lastName: "Johnson",
      dob: new Date("1988-04-12"),
      qualification: "Master in Public Policy",
      join: 2021,
      location: "California",
      description: "Committed to transparent and modern governance.",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      username: "bob_smith",
      firstName: "Bob",
      lastName: "Smith",
      dob: new Date("1985-09-20"),
      qualification: "PhD in Computer Science",
      join: 2020,
      location: "New York",
      description: "Advocating for technological progress and integrity.",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      username: "charlie_brown",
      firstName: "Charlie",
      lastName: "Brown",
      dob: new Date("1990-06-15"),
      qualification: "Juris Doctor",
      join: 2022,
      location: "Texas",
      description: "Champion for community civil rights and youth welfare.",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  // Insert Active Elections in 'voting' phase
  await db.collection("elections").insertMany([
    {
      name: "National Election 2026",
      candidates: ["alice_johnson", "bob_smith"],
      currentPhase: "voting",
    },
    {
      name: "State Assembly Election 2026",
      candidates: ["alice_johnson", "bob_smith", "charlie_brown"],
      currentPhase: "voting",
    },
    {
      name: "City Council Election 2025",
      candidates: ["alice_johnson", "bob_smith"],
      currentPhase: "result",
    },
  ]);

  // Insert Sample Voters (including users matching images in server/Faces/)
  await db.collection("users").insertMany([
    {
      username: "voter1",
      fname: "John",
      lname: "Doe",
      email: "voter1@example.com",
      mobile: "9876543210",
      location: "California",
      emailverified: true,
      password: "password123",
      isAdmin: false,
      avatar:
        "https://firebasestorage.googleapis.com/v0/b/luxuryhub-3b0f6.appspot.com/o/Site%20Images%2Fprofile.png?alt=media&token=6f94d26d-315c-478b-9892-67fda99d2cd6",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      username: "reddy123",
      fname: "Reddy",
      lname: "Voter",
      email: "reddy123@example.com",
      mobile: "9876543211",
      location: "California",
      emailverified: true,
      password: "password123",
      isAdmin: false,
      avatar: "reddy123.JPG",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      username: "ynr0007",
      fname: "YNR",
      lname: "Voter",
      email: "ynr0007@example.com",
      mobile: "9876543212",
      location: "New York",
      emailverified: true,
      password: "password123",
      isAdmin: false,
      avatar: "ynr0007.JPG",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  console.log("Database seeded successfully with candidates, elections, and voters!");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
