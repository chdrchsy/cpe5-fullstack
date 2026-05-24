const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');

// 📊 Maps to: GET http://localhost:5001/api/documents/stats
// Provides the live rows count for your dashboard statistics summary metric cards
router.get('/stats', documentController.getDashboardStats);

// 📄 Maps to: GET http://localhost:5001/api/documents
// Handles pulling the comprehensive array for your student document feeds
router.get('/', documentController.getStudentDocuments);

module.exports = router;