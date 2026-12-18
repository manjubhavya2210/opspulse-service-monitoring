
const Incident = require('../models/Incident');

const updateIncident = async (monitor, status) => {
  const filter = {
    user: monitor.user,
    monitor: monitor._id,
    status: 'OPEN'
  };

  const openIncident = await Incident.findOne(filter);

  // Create an incident when the monitor goes DOWN.
  if (status === 'DOWN' && !openIncident) {
    try {
      return await Incident.create({
        user: monitor.user,
        monitor: monitor._id,
        monitorName: monitor.name,
        monitorUrl: monitor.url,
        status: 'OPEN',
        startedAt: new Date()
      });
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
