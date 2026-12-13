# Playground

> Read this when: adding or changing a demo or anything under `playground/`.
> Parent: [architecture.md](../architecture.md) "Repository boundaries"

- **Do** use the playground to demonstrate public APIs and supported customization.
- Playground examples may integrate with `@loykin/gridkit` or other Loykin packages. **Don't** let
  those integrations silently become core DesignKit dependencies.
- **Do** check whether a new playground template also needs a public library export
  ([public-api.md](public-api.md)).
- **Don't** add a top-level navigation-style sidebar or header to a demo. **Because** every playground
  demo is rendered inside `SidebarShell`/`HeaderShell` (`playground/src/App.tsx`), which already
  provides app-level navigation chrome; a second one duplicates the shell.
- **Do**, before marking a new or changed demo done, load it in the browser at both `/sidebar/<id>`
  and `/header/<id>` and visually confirm there is exactly one navigation sidebar/header on screen.
- A demo that nests GridKit's `DataGridCard` in a template follows [styling.md](styling.md)
  "GridKit `DataGridCard` inside a DesignKit template".
- Guide demos follow [guides.md](guides.md).
