import { defineConfig } from 'vitepress'

const isDev = !process.argv.includes('build') && process.env.NODE_ENV !== 'production'

const urls = {
  hub: isDev ? 'http://formo.localhost:5170/' : 'https://bmidget.github.io/formo/',
  vue: isDev ? 'http://vue.formo.localhost:5171/' : 'https://bmidget.github.io/formo-vue/',
  react: isDev ? 'http://react.formo.localhost:5172/' : 'https://bmidget.github.io/formo-react/',
  reactNative: isDev ? 'http://react-native.formo.localhost:5173/' : 'https://bmidget.github.io/formo-react-native/',
}

const prodToDev: Record<string, string> = {
  'https://bmidget.github.io/formo/': urls.hub,
  'https://bmidget.github.io/formo-vue/': urls.vue,
  'https://bmidget.github.io/formo-react/': urls.react,
  'https://bmidget.github.io/formo-react-native/': urls.reactNative,
}

export default defineConfig({
  title: 'Formo',
  description: 'Forms as objects for Vue 3, React, and React Native.',
  base: process.env.VITEPRESS_BASE ?? '/',
  cleanUrls: true,
  transformPageData(pageData) {
    if (!isDev) return
    const actions = pageData.frontmatter?.hero?.actions
    if (Array.isArray(actions)) {
      for (const action of actions) {
        if (action.link && prodToDev[action.link]) {
          action.link = prodToDev[action.link]
        }
      }
    }
  },
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      { text: 'Ecosystem', link: '/ecosystem' },
      { text: 'formo-vue', link: urls.vue },
      { text: 'formo-react', link: urls.react },
      { text: 'formo-react-native', link: urls.reactNative },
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
          { text: 'formo-vue (Docs & Demos)', link: urls.vue },
          { text: 'formo-react (Docs & Demos)', link: urls.react },
          { text: 'formo-react-native (Docs & Demos)', link: urls.reactNative },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/bmidget/formo' }],
  },
  vite: {
    server: {
      host: 'formo.localhost',
      port: 5170,
      strictPort: true,
      allowedHosts: true,
    },
  },
})
