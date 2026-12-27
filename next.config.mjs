/** @type {import('next').NextConfig} */
export default {
  output: "export",            // Netlify serves the static files
  images: { unoptimized: true }, // pictures are hotlinked from Wikimedia
  trailingSlash: true,
};
