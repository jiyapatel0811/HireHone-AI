import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

// ELITE ADAPTER: Temporary in-memory database until we connect MongoDB.
const mockDatabase = {
  users: [] 
};

// ---------------------------------------------------------
// ROUTE 1: REGISTER (/api/auth/register)
// ---------------------------------------------------------
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation check
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // 2. Check if user already exists
    const existingUser = mockDatabase.users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email.' });
    }

    // 3. Cryptographic Hashing (Salt rounds = 10)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Save to "Database"
    const newUser = {
      id: Date.now().toString(),
      email,
      password: hashedPassword
    };
    mockDatabase.users.push(newUser);

    res.status(201).json({ message: 'User registered successfully.' });

  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ---------------------------------------------------------
// ROUTE 2: LOGIN (/api/auth/login)
// ---------------------------------------------------------
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user
    const user = mockDatabase.users.find(u => u.email === email);
    if (!user) {
      // 🚀 THE UPGRADE: Specific error when email is not found
      return res.status(404).json({ error: 'No account found with this email. Please register first.' });
    }

    // 2. Verify Password against Hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // 🚀 THE UPGRADE: Specific error when password is wrong
      return res.status(401).json({ error: 'Incorrect password. Please try again.' });
    }

    // 3. Generate JWT (Expires in 24 hours)
    const token = jwt.sign(
      { userId: user.id, email: user.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.status(200).json({ 
      message: 'Login successful', 
      token,
      user: { email: user.email }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;