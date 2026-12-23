
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        let token;

        // Check Authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            // Extract token
            token = req.headers.authorization.split(' ')[1];
        }

        // Check token exists
        if (!token) {
            return res.status(401).json({
                message: 'Not authorized, no token'
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find user from database
        req.user = await User.findById(decoded.id).select('-password');

        // Check user exists
        if (!req.user) {
            return res.status(401).json({
                message: 'User not found'
            });
        }

        // Allow access
        next();

    } catch (error) {
        console.log('Auth Error:', error.message);

        return res.status(401).json({
            message: 'Not authorized, token failed'
        });
    }
};

module.exports = { protect };
