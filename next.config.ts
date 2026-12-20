import type { NextConfig } from "next";
import { DIMENSION_ALIASES } from "./lib/seo/dimensions";
import { COMPARISON_ALIASES } from "./lib/data/truckComparisons";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,
  async redirects() {
    const dimensionRedirects = Object.entries(DIMENSION_ALIASES).map(
      ([alias, canonical]) => ({
        source: `/dimensions/${alias}`,
        destination: `/dimensions/${canonical}`,
        permanent: true,
      })
    );

    const comparisonRedirects = Object.entries(COMPARISON_ALIASES).map(
      ([alias, canonical]) => ({
        source: `/compare/${alias}`,
        destination: `/compare/${canonical}`,
        permanent: true,
      })
    );

    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.trucksizer.com',
          },
        ],
        destination: 'https://trucksizer.com/:path*',
        permanent: true,
      },
      ...dimensionRedirects,
      ...comparisonRedirects,
    ];
  },
};

export default nextConfig;
