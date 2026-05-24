const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. SIGNUP / REGISTER CONTROL
exports.register = async (req, res) => {
    // Explicit header safety line
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
    
    try {
        const { id_number, full_name, role, course, year_level, email, password } = req.body;

        if (!id_number || !full_name || !email || !password) {
            return res.status(400).json({ message: 'Required fields are missing.' });
        }

        // Check if user already exists
        const [existingUser] = await db.execute('SELECT * FROM users WHERE email = ? OR id_number = ?', [email, id_number]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'User with this ID or Email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Insert row into your MySQL users table
        await db.execute(
            'INSERT INTO users (id_number, full_name, role, course, year_level, email, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id_number, full_name, role || 'student', course || null, year_level || null, email, passwordHash]
        );

        res.status(201).json({ success: true, message: 'Account registered successfully!' });
    } catch (error) {
        console.error('❌ DATABASE REGISTRATION CRASH:', error); // Prints the real error to your backend VS Code terminal
        res.status(500).json({ message: 'Database error during registration.', error: error.message });
    }
};

// 2. LOGIN CONTROL
// 2. SAFE LOGIN CONTROL
exports.login = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
    
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials. (User not found)' });
        }

        const user = users[0];

        // Verify password hash
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials. (Password mismatch)' });
        }

        // 🛡️ Safe Extraction: Fallback to user.id if user.user_id doesn't exist
        const activeId = user.user_id || user.id || 1;

        const token = jwt.sign(
            { user_id: activeId, role: user.role || 'student' },
            process.env.JWT_SECRET || 'fallback_secret_key',
            { expiresIn: '24h' }
        );

        res.status(200).json({
            success: true,
            token,
            user: {
                idNumber: user.id_number,
                fullName: user.full_name,
                role: user.role,
                email: user.email,
                course: user.course,
                yearLevel: user.year_level
            }
        });
    } catch (error) {
        // This will print the precise message inside your terminal window now!
        console.error('❌ DATABASE LOGIN CRASH DETAIL:', error);
        res.status(500).json({ message: 'Database error during login.', error: error.message });
    }
};