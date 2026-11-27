# Formo Ecosystem

Formo separates **form logic** (fields, subforms, repeatable groups, validation, outcomes, and model/schema projection) from **rendering** (your components, views, and styling).

## Packages

### [formo-vue](https://bmidget.github.io/formo-vue/)
```sh
bun add formo-vue vee-validate
```
- Built on Vue 3 + VeeValidate + Tailwind CSS
- Supports Nuxt UI (`formo-vue/nuxt-ui`) and `shadcn-vue` registry presets
- Full i18n (`vue-i18n`, `laravel-vue-i18n`, built-in locales) and Laravel CSRF/419/422 handling
- [Source on GitHub](https://github.com/bmidget/formo-vue)

### [formo-react](https://bmidget.github.io/formo-react/)
```sh
bun add formo-react
```
- Forms as objects for React DOM (`<form>`, `<input>`, `<select>`, `<textarea>`, `<button>`)
- Shares the same core store, builder, rules, and `formo-react/schema` IR v1 layer
- [Source on GitHub](https://github.com/bmidget/formo-react)

### [formo-react-native](https://bmidget.github.io/formo-react-native/)
```sh
bun add formo-react-native
```
- Native React Native controls (`TextInput`, `Switch`, `Modal` select, `Pressable`, checklists, subforms, blueprints)
- Built-in light & dark mode support and `react-native-web` playground/docs
- [Source on GitHub](https://github.com/bmidget/formo-react-native)
