
const Monitor = require('../models/Monitor');
const { checkWebsite } = require('./healthCheckService');

let isRunning = false;

const runDueChecks = async () => {
  if (isRunning) return;

  isRunning = true;

  try {
    const monitors = await Monitor.find({ isActive: true });

    for (const monitor of monitors) {
      const intervalMs = monitor.checkInterval * 60 * 1000;

      const isDue =
        !monitor.lastCheckedAt ||
        Date.now() - monitor.lastCheckedAt.getTime() >= intervalMs;

      if (isDue) {
        try {
          await checkWebsite(monitor._id);
        } catch (error) {
          console.error(
            `Health check failed for ${monitor.name}:`,
            error.message
          );
        }
      }
    }
  } catch (error) {
    console.error('Monitoring scheduler error:', error.message);
  } finally {
    isRunning = false;
  }
};

const startMonitoringScheduler = () => {
  console.log('Monitoring scheduler started');

  // Run once when the scheduler starts
  runDueChecks();

  // Check for due monitors every minute
  setInterval(runDueChecks, 60 * 1000);
};

module.exports = { startMonitoringScheduler };
