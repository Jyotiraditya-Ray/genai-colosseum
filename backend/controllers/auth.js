const { User } = require('../models'); // Import User model from Sequelize setup
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SIGN UP LOGIC
exports.signup = async (req, res) => {
    console.log('Signup hit');
    console.log('Body:', req.body); 
    try {
    const { name, email, password } = req.body;

    // 🔥 ADD THIS VALIDATION
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email, and password are required'
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    // Hash the password for security
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create a new user in the database
    const newUser = await User.create({ name, email, password: hashedPassword });

    // Create a JSON Web Token for the new user session
    const token = jwt.sign({ email: newUser.email, id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Send back the new user's data and token
    res.status(201).json({ result: { id: newUser.id, name: newUser.name, email: newUser.email }, token });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong during the signup process." });
  }
};

// LOGIN LOGIC
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if a user with the given email exists
        const existingUser = await User.findOne({ where: { email } });
        if (!existingUser) {
            return res.status(404).json({ message: "User doesn't exist." });
        }

        // Compare the submitted password with the hashed password in the database
        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials." });
        }

        // If credentials are valid, create a token for the user session
        const token = jwt.sign({ email: existingUser.email, id: existingUser.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // Send back the user's data and token
        res.status(200).json({ result: { id: existingUser.id, name: existingUser.name, email: existingUser.email }, token });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong during the login process." });
    }
};
