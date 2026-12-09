import type { MDXComponents } from 'mdx/types';

export const mdxComponents: MDXComponents = {
    code: ({ className, children, ...rest }) => (
        <code className={className ?? 'language-javascript'} {...rest}>
            {children}
        </code>
    ),
};

export function useMDXComponents(
    components: MDXComponents = {}
): MDXComponents {
    return {
        ...mdxComponents,
        ...components,
    };
}
