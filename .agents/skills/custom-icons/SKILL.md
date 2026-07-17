---
name: custom-icons
description: Standardizes the process for adding and implementing icons in the React Native project. Use this whenever the user asks to add an icon, update a button with an icon, or build a UI component that requires iconography.
---

# Custom Icons Implementation

When adding or using icons in this React Native project, you MUST follow this strict workflow. All icons are sourced from `icones.js`.

## When to use this skill
- When creating a new screen or component that requires an icon.
- When replacing text with an icon.
- When the user explicitly asks to add a new icon from icones.js.

## How to use it: Step-by-Step

### Step 1: Register the Icon in JSON
Before using an icon in a component, verify if it exists in the constants file. If it does not, you must add it.
- **File path:** `src/shared/constants/icons/icons.json`
- **Format:** Add the new icon in alphabetical order using the format `"UPPERCASE_KEY": "pixel:icon-name"`.

Example:
```json
{
    "ARROW_LEFT": "pixel:angle-left",
    "ARROW_RIGHT": "pixel:angle-right",
    "HOME": "pixel:home",
    "SETTINGS": "pixel:cog",
    "YOUTUBE": "pixel:youtube"
}

```

### Step 2: Import the Requirements

To use the icon in any `.tsx` or `.jsx` file, you must import both the `Icon` component and the `Icons` constant dictionary.
Use absolute imports exactly as follows:

```typescript
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";

```

### Step 3: Implement the Component

Render the icon using the `Icon` component and passing the key from the `Icons` dictionary to the `icon` prop.

* The component accepts a `size` prop (number, defaults to 25). Use this prop to change the icon's size instead of applying width/height styles.
* The component supports styling via Unixwind using the `className` prop.
* It also supports standard React Native inline styles using the `style` prop for colors or margins.

**Correct Implementation Example:**

```tsx
// Using default size (25) and Unixwind for color
<Icon icon={Icons.SETTINGS} className="text-white" />

// Using custom size and inline styles for color
<Icon icon={Icons.YOUTUBE} size={40} style={{ tintColor: 'red' }} />

```

**CRITICAL RULE:** Never use generic `<svg>` or `<Image>` tags for icons. Always use the custom `<Icon />` component.