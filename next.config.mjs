/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'yellowcalfwp.gridspective.com',
                port: '',
            },
        ],
    },
};

export default nextConfig;
