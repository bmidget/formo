---
next: false
---

# Formo Ecosystem

Formo separates **form logic** (fields, subforms, repeatable groups, validation, outcomes, and model/schema projection) from **rendering** (your components, views, and styling).

Every package shares the same core concepts and the exact same framework-free `*/schema` layer (`fromZod`, `fromLaravel`, `fromJsonSchema`, `fromOpenApi`, `formFromModel`, and IR v1 JSON).

## Packages

### [formo-vue](https://bmidget.github.io/formo-vue/)
```sh
bun add formo-vue vee-validate
```
- Built on Vue 3 + VeeValidate + Tailwind CSS
- Swappable view themes (`defineTheme()`), `<FormoField>` slots, and `<FormoRest />`
- Supports **Nuxt UI** (`formo-vue/nuxt-ui`) and **shadcn-vue** registry presets
- Full i18n (`vue-i18n`, `laravel-vue-i18n`, built-in locales) and Laravel CSRF/419/422 handling
- [Source on GitHub](https://github.com/bmidget/formo-vue)

### [formo-react](https://bmidget.github.io/formo-react/)
```sh
bun add formo-react
```
- Forms as objects for React DOM (`<form>`, `<input>`, `<select>`, `<textarea>`, `<button>`)
- Fine-grained field subscriptions (`useFormoField`, `useFormoState`) so keystrokes only re-render the edited field
- Shares the same core store, builder, rules, and `formo-react/schema` IR v1 layer
- [Source on GitHub](https://github.com/bmidget/formo-react)

### [formo-react-native](https://bmidget.github.io/formo-react-native/)
```sh
bun add formo-react-native
```
- Native React Native controls (`TextInput`, `Switch`, `Modal` select, radios, checkboxes, checklists, subforms, blueprints)
- Built-in light & dark mode support and `react-native-web` playground/docs
- Shares `formo-react-native/schema` so mobile apps stay in sync with your web forms and backend rules
- [Source on GitHub](https://github.com/bmidget/formo-react-native)
