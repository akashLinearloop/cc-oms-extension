require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[${process.env.APP_NAME || 'cc-oms-extension'}] Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
