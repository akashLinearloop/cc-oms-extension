/**
 * Returns a health status payload for the service.
 * In future, this can be extended to include DB connectivity checks
 * once the shared Prisma repo is integrated.
 */
const getHealthStatus = () => {
  return {
    status: 'ok',
    service: process.env.APP_NAME || 'cc-oms-extension',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
  };
};

module.exports = { getHealthStatus };
