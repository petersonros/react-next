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
          },
          // allow acess by Methods
          // {
          //   key: 'Access-Control-Allow-Origin',
          //   value: 'GET'
          // }
        ]
      }
    ]
  }
}

module.exports = NextConfig