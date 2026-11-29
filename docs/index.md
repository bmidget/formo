---
layout: home

hero:
  name: Formo
  text: One form definition. Every framework.
  tagline: Share Zod schemas, Laravel rules, and form objects across Vue 3, React, and React Native — without rewriting validation or giving up layout control.
  actions:
    - theme: brand
      text: Explore Ecosystem
      link: /ecosystem
    - theme: alt
      text: formo-vue
      link: https://bmidget.github.io/formo-vue/
      target: _self
    - theme: alt
      text: formo-react
      link: https://bmidget.github.io/formo-react/
      target: _self
    - theme: alt
      text: formo-react-native
      link: https://bmidget.github.io/formo-react-native/
      target: _self

features:
  - title: Share One Zod or Laravel Schema Everywhere
    details: Define your model once in Zod, Laravel FormRequest rules, OpenAPI, or JSON Schema. Formo derives field types, labels, checklists, and validation across Vue, React, and React Native.
  - title: Forms as Objects, Not Template Boilerplate
    details: Access form.validate(), form.errors, form.val(), and form.load() anywhere in code — with nested subforms, repeatable blueprints, and conditional rules built in.
  - title: Bring Your Own Style (Not a UI Library)
    details: Formo ships with clean defaults, but it is not a component theme or widget kit. Plug in shadcn, Nuxt UI, Radix, React Native Paper, or style any layer with Tailwind / NativeWind classes.
  - title: Zero-Copy Backend Sync
    details: Map Laravel 422 validation errors onto nested fields, handle Sanctum XSRF/419 retries, and keep live external model updates in sync without clobbering user edits.
---

> **Bring Your Own Style:** Formo exists to help you **control your forms**—not to replace your design system. Although it ships with clean defaults, Formo is **not a UI component library**. Wire in **shadcn** (`shadcn-vue` / `shadcn/ui`), **Nuxt UI**, **Radix**, or **React Native Paper**, or style every layer directly with **Tailwind CSS** and **NativeWind** classes.

## One Schema, Three Renderers

Write your schema once (with **Zod**, **Laravel**, or **JSON Schema**) and project it into any Formo package using `only`, `except`, `readOnly`, and field overrides:

```ts
import { z } from 'zod'
import { fromZod, formFromModel } from 'formo-vue/schema' // or 'formo-react/schema' or 'formo-react-native/schema'

export const UserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['admin', 'editor', 'viewer']),
  newsletter: z.boolean().default(true),
})

// Same model, projected into Vue, React, or React Native:
const model = fromZod(UserSchema, { toJSONSchema: z.toJSONSchema })
const definition = formFromModel(model, {
  only: ['name', 'email', 'role', 'newsletter'],
})
```

Then render `definition` with `<FormoForm :form="definition" />` in Vue, `<FormoForm form={definition} />` in React, or `<FormoForm form={definition} />` in React Native — keeping identical validation rules, labels, and field paths across web and mobile.
