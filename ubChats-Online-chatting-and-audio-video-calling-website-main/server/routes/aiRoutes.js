const express = require('express');
const aiController = require('../controllers/aiController');

const router = express.Router();

// AI Chat endpoint
router.post('/chat', aiController.chat.bind(aiController));

// Quick reply suggestions endpoint
router.post('/quick-reply', aiController.quickReply.bind(aiController));

module.exports = router;
