import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Formo',
  description: 'Forms as objects for Vue 3, React, and React Native.',
  base: process.env.VITEPRESS_BASE ?? '/',
  cleanUrls: true,
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      { text: 'Ecosystem', link: '/ecosystem' },
      { text: 'formo-vue', link: 'https://bmidget.github.io/formo-vue/' },
      { text: 'formo-react', link: 'https://bmidget.github.io/formo-react/' },
      { text: 'formo-react-native', link: 'https://bmidget.github.io/formo-react-native/' },
    ],
    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Home', link: '/' },
          { text: 'Ecosystem & Packages', link: '/ecosystem' },
        ],
      },
      {
        text: 'Libraries',
        items: [
          { text: 'formo-vue (Docs & Demos)', link: 'https://bmidget.github.io/formo-vue/' },
          { text: 'formo-react (Docs & Demos)', link: 'https://bmidget.github.io/formo-react/' },
          { text: 'formo-react-native (Docs & Demos)', link: 'https://bmidget.github.io/formo-react-native/' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/bmidget/formo' }],
  },
})
