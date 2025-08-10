// next.config.js
const withPWA = require('next-pwa')({
    dest: 'public',
    register: true,
    skipWaiting: true
});

const nextConfig = {
    experimental: {
        allowedDevOrigins: ['*'], // cuidado com isso em produção!
    },
    reactStrictMode: true
};

module.exports = withPWA(nextConfig);
