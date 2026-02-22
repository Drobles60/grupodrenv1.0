/** @type {import('next').NextConfig} */
const nextConfig = {
    typescript: {
        ignoreBuildErrors: true,
    },
    images: {
        unoptimized: true,
    },
    turbopack: {
        // explicit root to avoid Next.js workspace-root inference warnings
        // use process.cwd() because this file is an ES module where __dirname is undefined
        root: process.cwd(),
    },
}

export default nextConfig