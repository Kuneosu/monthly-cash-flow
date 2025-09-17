/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  images: {
    domains: ['ybdegdvhpnvqenhpwtqs.supabase.co'],
  },
  outputFileTracingRoot: __dirname,
}

module.exports = nextConfig