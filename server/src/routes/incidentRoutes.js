
const express = require('express');
const router = express.Router();

const {
  getIncidents,
  getOpenIncidents,
  getResolvedIncidents,
  getIncidentById
} = require('../controllers/incidentController');

const { protect } = require('../middleware/authMiddleware');

// Protect all incident routes
router.use(protect);

// Get all incidents
router.get('/', getIncidents);

// Get open incidents
router.get('/open', getOpenIncidents);

// Get resolved incidents
router.get('/resolved', getResolvedIncidents);

// Get one incident
router.get('/:id', getIncidentById);

module.exports = router;
