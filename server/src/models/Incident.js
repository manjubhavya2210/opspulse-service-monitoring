
const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    monitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Monitor',
      required: true
    },

    // Preserve monitor details for historical incident records
    monitorName: {
      type: String,
      required: true,
      trim: true
    },

    monitorUrl: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ['OPEN', 'RESOLVED'],
      default: 'OPEN'
    },

    startedAt: {
      type: Date,
      default: Date.now
    },

    resolvedAt: {
      type: Date,
      default: null
    },

    duration: {
      type: Number,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Allow only one OPEN incident per user and monitor.
// RESOLVED historical incidents are not restricted.
incidentSchema.index(
  { user: 1, monitor: 1 },
  {
    unique: true,
    partialFilterExpression: { status: 'OPEN' },
    name: 'one_open_incident_per_monitor'
  }
);

module.exports = mongoose.model('Incident', incidentSchema);
