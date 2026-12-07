import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

 
const appName = import.meta.env.VITE_APP_NAME || 'SiPustaka9';
 
const pages = {
    ...import.meta.glob('./pages/**/*.tsx'),
    ...import.meta.glob('../../Modules/**/resources/js/pages/**/*.tsx'),
};
 
createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => {
        const normalPath = `./pages/${name}.tsx`;
        const modulePath = `../../Modules/${name.replace('/', '/resources/js/pages/')}.tsx`;
        const pagePath = modulePath in pages ? modulePath : normalPath;
 
        return resolvePageComponent(pagePath, pages);
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#6b422e' },
});
