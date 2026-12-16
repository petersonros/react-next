/** @type {import('next').NextConfig} */

const NextConfig = {
  reactStrictMode: true,

  // Impede o `next dev` de gerar o AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },

  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'petersonros.com' }]
  }
}

module.exports = NextConfig
