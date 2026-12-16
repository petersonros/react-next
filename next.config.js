/** @type {import('next').NextConfig} */

const NextConfig = {
  reactStrictMode: true,

  // Impede o `next dev` de gerar o AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  }
}

module.exports = NextConfig
