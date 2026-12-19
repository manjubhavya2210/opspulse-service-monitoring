
const mongoose = require('mongoose');
const ipaddr = require('ipaddr.js');

const monitorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    name: {
      type: String,
      required: [true, 'Monitor name is required'],
      trim: true,
      minlength: [2, 'Monitor name must contain at least 2 characters'],
      maxlength: [50, 'Monitor name cannot exceed 50 characters']
    },

    url: {
      type: String,
      required: [true, 'Website URL is required'],
      trim: true,
      validate: {
        validator: function (value) {
          try {
            const parsedUrl = new URL(value);

            if (
              !['http:', 'https:'].includes(parsedUrl.protocol) ||
              !parsedUrl.hostname
            ) {
              return false;
            }

            const hostname = parsedUrl.hostname
              .toLowerCase()
              .replace(/^\[|\]$/g, '')
              .replace(/\.$/, '');

            if (
              hostname === 'localhost' ||
              hostname.endsWith('.localhost') ||
              hostname.endsWith('.local')
            ) {
              return false;
            }

            try {
              return ipaddr.process(hostname).range() === 'unicast';
            } catch {
              // Domain names are checked before health-check requests.
              return true;
            }
          } catch {
            return false;
          }
        },
        message: 'Please enter a valid public HTTP or HTTPS URL'
      }
    },

    method: {
      type: String,
      enum: {
        values: ['GET', 'HEAD'],
        message: 'HTTP method must be GET or HEAD'
      },
      default: 'GET'
    },

    checkInterval: {
      type: Number,
      required: true,
      min: [1, 'Check interval must be at least 1 minute'],
      max: [60, 'Check interval cannot exceed 60 minutes'],
      validate: {
        validator: Number.isInteger,
        message: 'Check interval must be a whole number'
      },
      default: 5
    },

    isActive: {
      type: Boolean,
      default: true
    },

    status: {
      type: String,
      enum: ['UNKNOWN', 'UP', 'DOWN'],
      default: 'UNKNOWN'
    },

    lastCheckedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Monitor', monitorSchema);
