// backend/src/routes/formRoutes.js
const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');                     // JWT guard
const controller = require('../controllers/formController');    // <- uses your names

// Guard invalid ids so Mongoose never throws on bad ObjectId
router.param('id', (req, res, next, id) => {
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return res.status(400).json({ message: 'invalid form id' });
  }
  next();
});

// Create a form (auth)
router.post('/', auth, controller.create);

// Enable/disable share (auth; controller checks ownership itself)
router.post('/:id/share', auth, controller.share);

// Public (no auth)
router.get('/s/:shareId', controller.getPublic);
router.post('/s/:shareId/responses', controller.submitPublicResponse);

// Analytics (auth; controller checks ownership itself)
router.get('/:id/analytics', auth, controller.analytics);

module.exports = router;
