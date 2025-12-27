const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      secure: false,
      pathRewrite: {
        '^/api': '/api',
      },
      onProxyReq: (proxyReq, req, res) => {
        // Add any custom headers here if needed
        const token = localStorage.getItem('token');
        if (token) {
          proxyReq.setHeader('Authorization', `Bearer ${token}`);
        }
      },
    })
  );
};
