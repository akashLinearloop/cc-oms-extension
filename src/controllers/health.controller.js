const { getHealthStatus } = require('../services/health.service');

/**
 * GET /api/v1/health
 * Returns the current health status of the service.
 */
const checkHealth = (req, res) => {
  try {
    const status = getHealthStatus();
    return res.status(200).json({
      success: true,
      data: status,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Health check failed',
    });
  }
};

module.exports = { checkHealth };
