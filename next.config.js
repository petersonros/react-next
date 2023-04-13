/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  headers: async () => {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: 'Acess-Control-Allow-Origin', value: '*' },
          // { key: 'Acess-Control-Allow-Methods', value: 'GET' }
        ]
      }
    ]
  }
}


module.exports = nextConfig
