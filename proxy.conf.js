// Chuyển các request /api sang backend ticket-api khi chạy `npm start`
module.exports = {
  '/api': {
    target: 'http://localhost:5180',
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
  },
};
