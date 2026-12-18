
require('dotenv').config();

const { startMonitoringScheduler } = require('./services/monitoringScheduler');

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    startMonitoringScheduler();
  });
};
start();