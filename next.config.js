/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoids _webpack_require__.n is not a function (Webpack/React default export)
  swcMinify: false,
};

module.exports = nextConfig;
