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
      { text: 'formo-vue', link: urls.vue, target: '_self' },
      { text: 'formo-react', link: urls.react, target: '_self' },
      { text: 'formo-react-native', link: urls.reactNative, target: '_self' },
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
          { text: 'formo-vue (Docs & Demos)', link: urls.vue, target: '_self' },
          { text: 'formo-react (Docs & Demos)', link: urls.react, target: '_self' },
          { text: 'formo-react-native (Docs & Demos)', link: urls.reactNative, target: '_self' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/bmidget/formo' }],
  },
  markdown: {
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const href = token.attrGet('href')
        if (
          href &&
          (href.startsWith('https://bmidget.github.io/formo') || href.includes('formo.localhost'))
        ) {
          if (isDev && prodToDev[href]) {
            token.attrSet('href', prodToDev[href])
          }
          token.attrSet('target', '_self')
          if (token.attrs) {
            token.attrs = token.attrs.filter(([name]) => name !== 'rel')
          }
        }
        return defaultRender(tokens, idx, options, env, self)
      }
    },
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
