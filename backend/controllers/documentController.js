const db = require('../config/db');

// 📄 1. Fetch All Documents with Category/Folder Names joined automatically
exports.getStudentDocuments = async (req, res) => {
    try {
        const query = `
            SELECT d.*, f.folder_name AS category_classification 
            FROM documents d
            LEFT JOIN folders f ON d.folder_id = f.folder_id
            ORDER BY d.created_at DESC
        `;
        const [rows] = await db.execute(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('❌ DATABASE FETCH DOCUMENTS CRASH:', error);
        res.status(500).json({ message: 'Failed to retrieve database documents.', error: error.message });
    }
};

// 📊 2. Fetch Global Summary Counts for Dashboard Statistics Cards
exports.getDashboardStats = async (req, res) => {
    try {
        // Run count queries concurrently across your XAMPP tables
        const [[docCount]] = await db.execute('SELECT COUNT(*) AS total FROM documents');
        const [[folderCount]] = await db.execute('SELECT COUNT(*) AS total FROM folders');
        
        // Defaulting session download actions to 0 for now
        const totalDownloads = 0; 

        res.status(200).json({
            availableDocuments: docCount.total,
            downloadedDocuments: totalDownloads,
            documentCategories: folderCount.total,
            profileStatus: 'ACTIVE'
        });
    } catch (error) {
        console.error('❌ DATABASE DASHBOARD STATS CRASH:', error);
        res.status(500).json({ message: 'Failed to compile dashboard metrics.', error: error.message });
    }
};