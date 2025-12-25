import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
    site: 'https://sunny-s-Blog.github.io',
    base: '/sunny-s-Blog.github.io',

    integrations: [tailwind()],

    build: {
        format: 'file'
    }
});
