import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.tsx');


const nextConfig = {
  reactStrictMode: false,

  images: {
    remotePatterns: [{
      protocol: "https",
      hostname: "dashboard.assist-10.com"
    }, {
      protocol: "https",
      hostname: "cdn.sportmonks.com"
    }]
  }



};

export default withNextIntl(nextConfig);
