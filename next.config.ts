import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output:'standalone'
};

const withNextIntl = require('next-intl/plugin')('./i18n/request.ts');
export default withNextIntl(nextConfig);