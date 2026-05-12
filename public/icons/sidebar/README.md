# Sidebar SVG Icons

Use this folder for all custom sidebar icons.

## Category folders

- `navigation/` - main navigation items (Dashboard, Property, Profile, etc.)
- `utility/` - utility items (Logout, Settings, Help, etc.)
- `status/` - optional status/state variants if needed later

## Naming convention

- Use kebab-case file names.
- Keep names semantic, e.g.:
  - `dashboard.svg`
  - `property.svg`
  - `profile.svg`
  - `logout.svg`

## Example usage

```tsx
<Image src="/icons/sidebar/navigation/dashboard.svg" alt="Dashboard" width={20} height={20} />
```
