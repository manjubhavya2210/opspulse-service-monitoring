
const Incident = require('../models/Incident');

const updateIncident = async (monitor, status) => {
  const openIncident = await Incident.findOne({
    user: monitor.user,
    monitor: monitor._id,
    status: 'OPEN'
  });

  // Create an incident when the monitor goes DOWN
  if (status === 'DOWN' && !openIncident) {
    return Incident.create({
      user: monitor.user,
      monitor: monitor._id,
      monitorName: monitor.name,
      monitorUrl: monitor.url,
      status: 'OPEN',
      startedAt: new Date()
    });
  }

  // Resolve the existing incident when the monitor recovers
  if (status === 'UP' && openIncident) {
    const resolvedAt = new Date();

    openIncident.status = 'RESOLVED';
    openIncident.resolvedAt = resolvedAt;
    openIncident.duration =
      resolvedAt.getTime() - openIncident.startedAt.getTime();

    await openIncident.save();

    return openIncident;
  }

  return openIncident;
};

module.exports = { updateIncident };
