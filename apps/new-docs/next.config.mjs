import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
	transpilePackages: ["@design-atlas/react", "@design-atlas/css"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
