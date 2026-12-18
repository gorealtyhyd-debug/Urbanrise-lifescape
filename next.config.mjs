const production = process.env.NODE_ENV === 'production';

/** Static export: `npm run build` writes plain HTML, CSS, JS and images to /dist. No server needed. */
export default {
  output: 'export',
  distDir: production ? 'dist' : '.next',
  images: {unoptimized: true},
  reactStrictMode: true,
  allowedDevOrigins: ['**.run.app', '**.googleusercontent.com', 'localhost', '127.0.0.1'],
  turbopack: {root: import.meta.dirname},
};
