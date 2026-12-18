
const Monitor = require('../models/Monitor');

const { updateIncident } = require('./incidentService');

const checkWebsite = async (monitorId) => {
  const monitor = await Monitor.findById(monitorId);

  if (!monitor || !monitor.isActive) {
    return null;
  }

  const controller = new AbortController();

  // Stop the request if the website takes too long
  const timeout = setTimeout(() => {
    controller.abort();
  }, 10000);

  let status = 'DOWN';
  let responseTime = null;
  let statusCode = null;

  const startTime = Date.now();

  try {
    const response = await fetch(monitor.url, {
      method: monitor.method,
      signal: controller.signal,
      redirect: 'manual'
    });

    responseTime = Date.now() - startTime;
    statusCode = response.status;

    status = response.ok ? 'UP' : 'DOWN';
  } catch (error) {
    status = 'DOWN';
  } finally {
    clearTimeout(timeout);
  }
 monitor.status = status;
 monitor.lastCheckedAt = new Date();

  await monitor.save();

  await updateIncident(monitor, status);

  return {
    monitorId: monitor._id,
    status,
    responseTime,
    statusCode,
    checkedAt: monitor.lastCheckedAt
  };
};

module.exports = { checkWebsite };
