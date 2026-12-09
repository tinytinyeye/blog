import createMDX from '@next/mdx';

const withMDX = createMDX({
    extension: /\.mdx?$/,
    options: {
        remarkPlugins: ['remark-gfm'],
        rehypePlugins: ['rehype-prism-plus'],
    },
});

export default withMDX({
    pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
    transpilePackages: ['@mui/lab', '@mui/material'],
});
