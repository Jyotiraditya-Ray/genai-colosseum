const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = async (req, res, next) => {
    try {
        // 1. Get the token from the request header
        const authHeader = req.headers.authorization;

        // 2. Check if the token exists and is correctly formatted
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Authentication token is required.' });
        }

        const token = authHeader.split(' ')[1];

        // 3. Verify the token
        let decodedData;

        // Use the secret from your .env file to verify the token's signature
        decodedData = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. Attach the user's ID to the request object
        // This makes the user's ID available in the next controller function
        req.userId = decodedData?.id;

        // 5. If everything is okay, proceed to the next function (the controller)
        next();

    } catch (error) {
        console.error("Authentication error:", error);
        // This will catch expired tokens or invalid signatures
        res.status(401).json({ message: 'Token is not valid.' });
    }
};

module.exports = auth;
