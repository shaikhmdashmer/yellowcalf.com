/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'export',
    // trailingSlash: true,

    images: {
        remotePatterns: [
            {
                protocol: 'https',
                // hostname: 'yellowcalfwp.gridspective.com',
                hostname: 'wp.yellowcalf.com',
                port: '',
            },
        ],
    },
};

export default nextConfig;
