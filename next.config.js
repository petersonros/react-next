/** @type {import('next').NextConfig} */

const NextConfig = {
  reactStrictMode: true,

  images: {
    domains: ['petersonros.com']
  },

  headers: async () => {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*'
          }
        ]
      }
    ]
  }
}

module.exports = NextConfig