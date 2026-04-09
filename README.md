# EduPress Blocks

A companion Gutenberg blocks plugin for the EduPress school theme.

## Overview

EduPress Blocks provides custom blocks designed to work alongside the EduPress Full Site Editing theme.

### Included Block

- **Assignment Card**
  - Assignment title
  - Deadline
  - Status

## Why This Plugin Exists

The theme handles the site structure and design system, while this plugin handles reusable functional blocks for school workflows.

This separation is best practice for WordPress distribution because:

- the theme stays focused on presentation
- blocks remain usable across theme changes
- the plugin can be installed independently on other sites

## Installation

### From Releases

1. Download the latest `EduPress-Blocks` zip from GitHub Releases.
2. In WordPress, go to **Plugins → Add New → Upload Plugin**.
3. Upload the zip and activate it.

### From Source

1. Copy the `edupress-blocks` folder into `wp-content/plugins/`.
2. Activate **EduPress Blocks** in the WordPress admin.

## Usage

1. Open the WordPress editor.
2. Add the **Assignment Card** block.
3. Fill in the assignment title, deadline, and status.

## File Structure

```
edupress-blocks/
├── edupress-blocks.php
└── assignment-card/
    ├── block.json
    ├── index.js
    ├── style.css
    └── editor.css
```

## Notes

- The plugin is registered from `edupress-blocks.php`.
- The block uses a modern `block.json`-based registration flow.
- Keep the plugin and theme releases in sync for the best experience.

## License

GPL-2.0-or-later
