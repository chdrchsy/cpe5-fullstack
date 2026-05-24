process.on('uncaughtException', (err) => {
    console.error('\n❌ [CRITICAL CRASH DETECTED]:\n', err.stack);
    process.exit(1);
});
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const documentRoutes = require('./routes/documentRoutes');

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/folders', (req, res) => {
    res.status(200).json([
        { folder_id: 1, folder_name: 'Institutional Records' },
        { folder_id: 2, folder_name: 'Curriculum Files' },
        { folder_id: 3, folder_name: 'Syllabus Repository' }
    ]);
});

// Replace your existing /api/users/update route with this
app.put('/api/users/update', (req, res) => {
    // We expect the frontend to send the keys exactly like this
    const { full_name, course, id_number } = req.body;

    if (!id_number) {
        return res.status(400).json({ error: "ID Number is required for update." });
    }

    const query = "UPDATE users SET full_name = ?, course = ? WHERE id_number = ?";
    const params = [full_name || null, course || null, id_number];

    db.query(query, params, (err, result) => {
        if (err) {
            console.error('Update error:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Success' });
    });
});

app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.execute('SHOW TABLES');
        res.status(200).json({ success: true, message: "Connected to lspu_erdms!", tables: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: "Handshake failed.", error: error.message });
    }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`\n🚀 [SERVER ACTIVE] Running on http://localhost:${PORT}`);
});