import { MDXProvider } from '@mdx-js/react';

import { mdxComponents } from 'mdx-components';
import 'styles/main.css';
import 'styles/prism.css';

export default function App({ Component, pageProps }) {
    return (
        <MDXProvider components={mdxComponents}>
            <Component {...pageProps} />
        </MDXProvider>
    );
}
