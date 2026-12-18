
const mongoose = require('mongoose');
const Incident = require('../models/Incident');

// Validate MongoDB document IDs
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Get all incidents belonging to the logged-in user
const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({
      user: req.user._id
    })
      .populate('monitor', 'name url status')
      .sort({ startedAt: -1 });

    return res.status(200).json(incidents);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch incidents'
    });
  }
};

// Get only open incidents
const getOpenIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({
      user: req.user._id,
      status: 'OPEN'
    })
      .populate('monitor', 'name url status')
      .sort({ startedAt: -1 });

    return res.status(200).json(incidents);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch open incidents'
    });
  }
};

// Get only resolved incidents
const getResolvedIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({
      user: req.user._id,
      status: 'RESOLVED'
    })
      .populate('monitor', 'name url status')
      .sort({ startedAt: -1 });

    return res.status(200).json(incidents);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch resolved incidents'
    });
  }
};

// Get one incident by ID
const getIncidentById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid incident ID'
      });
    }

    const incident = await Incident.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('monitor', 'name url status');

    if (!incident) {
      return res.status(404).json({
        message: 'Incident not found'
      });
    }

    return res.status(200).json(incident);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch incident'
    });
  }
};

module.exports = {
  getIncidents,
  getOpenIncidents,
  getResolvedIncidents,
  getIncidentById
};
