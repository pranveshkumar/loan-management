const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Dummy users (for hackathon demo)
const users = [
  { id: 1, name: "Admin", role: "ADMIN", email: "admin@test.com", password: "123456" },
  { id: 2, name: "Lender", role: "LENDER", email: "lender@test.com", password: "123456" },
  { id: 3, name: "Borrower", role: "BORROWER", email: "borrower@test.com", password: "123456" },
  { id: 4, name: "Analyst", role: "ANALYST", email: "analyst@test.com", password: "123456" },
];

// ✅ Health check
app.get("/", (req, res) => {
  res.send("Loan Platform Backend Running ✅");
});

// ✅ Login API
app.post("/api/auth/login", (req, res) => {
  const { email, password, role } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password && u.role === role
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = "dummy-token-" + user.id;

  res.json({
    token,
    user: { id: user.id, name: user.name, role: user.role, email: user.email },
  });
});

// ✅ FORCE PORT 5050
app.listen(5050, () => {
  console.log("🔥 Backend running on port 5050");
});