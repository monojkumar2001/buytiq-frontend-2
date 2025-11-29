module.exports = {
    images: {
        domains: ['img.youtube.com', 'localhost'], // Allow both YouTube and localhost
    },
    exportPathMap: async function (
        defaultPathMap,
        { dev, dir, outDir, distDir, buildId },
    ) {
        return {
            ...defaultPathMap,
            '/passwordreset/[token]': { page: '/passwordreset/[token]' },
            '/404': { page: '/404' },
            '/500': { page: '/500' },
            '/sitemap.xml': { page: '/sitemap.xml' },
        };
    },
    // webpack: (config) => {
    //     config.optimization.splitChunks = {
    //         chunks: 'all',
    //     };
    //     return config;
    // },
};
