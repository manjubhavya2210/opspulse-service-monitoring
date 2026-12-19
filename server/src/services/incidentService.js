
const Incident = require('../models/Incident');

const openIncidentFilter = (monitor) => ({
  user: monitor.user,
  monitor: monitor._id,
  status: 'OPEN'
});

const createIncident = (monitor) => {
  return Incident.create({
    user: monitor.user,
    monitor: monitor._id,
    monitorName: monitor.name,
    monitorUrl: monitor.url,
    status: 'OPEN',
    startedAt: new Date()
  });
};

const resolveIncident = async (incident) => {
  const resolvedAt = new Date();

  incident.status = 'RESOLVED';
  incident.resolvedAt = resolvedAt;
  incident.duration =
    resolvedAt.getTime() - incident.startedAt.getTime();

  await incident.save();

  return incident;
};

const updateIncident = async (monitor, status) => {
  const filter = openIncidentFilter(monitor);

  const openIncident = await Incident.findOne(filter);

  // Create an incident when the monitor goes DOWN.
  if (status === 'DOWN' && !openIncident) {
    try {
      return await createIncident(monitor);
    } catch (error) {
      // Another simultaneous request may have created it first.
      if (error.code === 11000) {
        return Incident.findOne(filter);
      }

      throw error;
    }
  }

  // Resolve the existing incident when the monitor recovers.
  if (status === 'UP' && openIncident) {
    return resolveIncident(openIncident);
  }

  return openIncident;
};

module.exports = { updateIncident };
