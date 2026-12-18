
const mongoose = require('mongoose');
const Monitor = require('../models/Monitor');

// Validate MongoDB document IDs
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create a new monitor
const createMonitor = async (req, res) => {
  try {
    const { name, url, method, checkInterval } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        message: 'Name and URL are required'
      });
    }

    const monitor = await Monitor.create({
      user: req.user._id,
      name,
      url,
      method,
      checkInterval
    });

    return res.status(201).json({
      message: 'Monitor created successfully',
      monitor
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        message: error.message
      });
    }

    return res.status(500).json({
      message: 'Failed to create monitor'
    });
  }
};

// Get all monitors belonging to the logged-in user
const getMonitors = async (req, res) => {
  try {
    const monitors = await Monitor.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json(monitors);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch monitors'
    });
  }
};

// Get one monitor
const getMonitorById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid monitor ID'
      });
    }

    const monitor = await Monitor.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!monitor) {
      return res.status(404).json({
        message: 'Monitor not found'
      });
    }

    return res.status(200).json(monitor);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch monitor'
    });
  }
};

// Update a monitor
const updateMonitor = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid monitor ID'
      });
    }

    const allowedFields = [
      'name',
      'url',
      'method',
      'checkInterval',
      'isActive'
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'No valid fields provided for update'
      });
    }

    const monitor = await Monitor.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!monitor) {
      return res.status(404).json({
        message: 'Monitor not found'
      });
    }

    return res.status(200).json({
      message: 'Monitor updated successfully',
      monitor
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        message: error.message
      });
    }

    return res.status(500).json({
      message: 'Failed to update monitor'
    });
  }
};

// Delete a monitor
const deleteMonitor = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid monitor ID'
      });
    }

    const monitor = await Monitor.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!monitor) {
      return res.status(404).json({
        message: 'Monitor not found'
      });
    }

    return res.status(200).json({
      message: 'Monitor deleted successfully'
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to delete monitor'
    });
  }
};

module.exports = {
  createMonitor,
  getMonitors,
  getMonitorById,
  updateMonitor,
  deleteMonitor
};
