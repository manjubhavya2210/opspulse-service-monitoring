
const express = require('express');
const router = express.Router();

const {
  createMonitor,
  getMonitors,
  getMonitorById,
  updateMonitor,
  deleteMonitor
} = require('../controllers/monitorController');

const { protect } = require('../middleware/authMiddleware');

// All monitor routes require authentication
router.use(protect);

// Create a monitor
router.post('/', createMonitor);

// Get all monitors
router.get('/', getMonitors);

// Get one monitor
router.get('/:id', getMonitorById);

// Update a monitor
router.put('/:id', updateMonitor);

// Delete a monitor
router.delete('/:id', deleteMonitor);

module.exports = router;
