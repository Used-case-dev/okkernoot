<p align="center"><img src="assets/okkernoot.webp" width="64" alt=""></p>
<h1 align="center">Okkernoot, the free parts</h1>
<p align="center">236 components, blocks and screens for apps and websites.<br>React, Vue, Svelte, Angular, Astro, plain HTML or a web component. With Tailwind or plain CSS.</p>
<p align="center"><a href="https://okkernoot.dev/lib/">Try every part</a> · <a href="https://okkernoot.dev">okkernoot.dev</a></p>

![Eight of the free parts](assets/parts.webp)

## Take a part

Look it up in [the list](#the-parts), open it in your framework and copy the file. Or let the terminal do it:

```
npx https://okkernoot.dev/cli.tgz add button --react
```

Every part needs the shared file once: `okkernoot.css` for colors and type, and `okkernoot.js` for menus and messages. They stand in the folder of your framework.

```tsx
import { Button } from "@/components/okkernoot/Button";

export default function Page() {
  return <Button />;
}
```

Text, names, numbers and photos in a part are samples. Put in your own. Photos load from okkernoot.dev until you do.

## Give it to your AI

```
claude mcp add --transport http okkernoot https://okkernoot.dev/mcp
codex mcp add okkernoot --url https://okkernoot.dev/mcp
```

Works with Claude, Claude Code, Cursor, ChatGPT and everything else that can use an MCP server. It asks you to log in once, and a free account is enough for the free parts. Copying from this repository or from the site needs no account.

## Lucide icons with motion and sound

All 2,212 Lucide icons, each with its own motion and its own sound. Try them on [okkernoot.dev/lucide](https://okkernoot.dev/lucide), or take one:

```
npx shadcn@latest add https://okkernoot.dev/r/lucide-bell.json
```

## What is in here

| Folder | What you get |
| --- | --- |
| `react` | TSX with Tailwind classes |
| `react-css` | TSX with a CSS file |
| `vue`, `svelte`, `angular`, `astro` | The same parts for that framework, with Tailwind classes |
| `html` | HTML with a CSS file |
| `element` | A web component, for WordPress, Webflow and Shopify |

Okkernoot has 738 parts. The other 502 are Pro: [one payment](https://okkernoot.dev/pro), no subscription. You can open and try those on the site as well.

## The parts

### Basics

| Part | Try it | Code |
| --- | --- | --- |
| Button | [Open](https://okkernoot.dev/lib/#/c/Button) | [React](react/Button.tsx) · [Vue](vue/Button.vue) · [Svelte](svelte/Button.svelte) · [Angular](angular/Button.ts) · [Astro](astro/Button.astro) · [HTML](html/Button.html) |
| Button group | [Open](https://okkernoot.dev/lib/#/c/ButtonGroup) | [React](react/ButtonGroup.tsx) · [Vue](vue/ButtonGroup.vue) · [Svelte](svelte/ButtonGroup.svelte) · [Angular](angular/ButtonGroup.ts) · [Astro](astro/ButtonGroup.astro) · [HTML](html/ButtonGroup.html) |
| Icon buttons | [Open](https://okkernoot.dev/lib/#/c/IconOptions) | [React](react/IconOptions.tsx) · [Vue](vue/IconOptions.vue) · [Svelte](svelte/IconOptions.svelte) · [Angular](angular/IconOptions.ts) · [Astro](astro/IconOptions.astro) · [HTML](html/IconOptions.html) |
| Tag | [Open](https://okkernoot.dev/lib/#/c/Tag) | [React](react/Tag.tsx) · [Vue](vue/Tag.vue) · [Svelte](svelte/Tag.svelte) · [Angular](angular/Tag.ts) · [Astro](astro/Tag.astro) · [HTML](html/Tag.html) |
| Avatar | [Open](https://okkernoot.dev/lib/#/c/Avatar) | [React](react/Avatar.tsx) · [Vue](vue/Avatar.vue) · [Svelte](svelte/Avatar.svelte) · [Angular](angular/Avatar.ts) · [Astro](astro/Avatar.astro) · [HTML](html/Avatar.html) |
| Tooltip | [Open](https://okkernoot.dev/lib/#/c/Tooltip) | [React](react/Tooltip.tsx) · [Vue](vue/Tooltip.vue) · [Svelte](svelte/Tooltip.svelte) · [Angular](angular/Tooltip.ts) · [Astro](astro/Tooltip.astro) · [HTML](html/Tooltip.html) |
| Skeleton | [Open](https://okkernoot.dev/lib/#/c/Skeleton) | [React](react/Skeleton.tsx) · [Vue](vue/Skeleton.vue) · [Svelte](svelte/Skeleton.svelte) · [Angular](angular/Skeleton.ts) · [Astro](astro/Skeleton.astro) · [HTML](html/Skeleton.html) |
| Empty state | [Open](https://okkernoot.dev/lib/#/c/EmptyState) | [React](react/EmptyState.tsx) · [Vue](vue/EmptyState.vue) · [Svelte](svelte/EmptyState.svelte) · [Angular](angular/EmptyState.ts) · [Astro](astro/EmptyState.astro) · [HTML](html/EmptyState.html) |
| Typography | [Open](https://okkernoot.dev/lib/#/c/Typography) | [React](react/Typography.tsx) · [Vue](vue/Typography.vue) · [Svelte](svelte/Typography.svelte) · [Angular](angular/Typography.ts) · [Astro](astro/Typography.astro) · [HTML](html/Typography.html) |
| Logo | [Open](https://okkernoot.dev/lib/#/c/Logo) | [React](react/Logo.tsx) · [Vue](vue/Logo.vue) · [Svelte](svelte/Logo.svelte) · [Angular](angular/Logo.ts) · [Astro](astro/Logo.astro) · [HTML](html/Logo.html) |
| Keyboard keys | [Open](https://okkernoot.dev/lib/#/c/Kbd) | [React](react/Kbd.tsx) · [Vue](vue/Kbd.vue) · [Svelte](svelte/Kbd.svelte) · [Angular](angular/Kbd.ts) · [Astro](astro/Kbd.astro) · [HTML](html/Kbd.html) |

### Buttons

| Part | Try it | Code |
| --- | --- | --- |
| Button kinds | [Open](https://okkernoot.dev/lib/#/c/ButtonKinds) | [React](react/ButtonKinds.tsx) · [Vue](vue/ButtonKinds.vue) · [Svelte](svelte/ButtonKinds.svelte) · [Angular](angular/ButtonKinds.ts) · [Astro](astro/ButtonKinds.astro) · [HTML](html/ButtonKinds.html) |
| Button states | [Open](https://okkernoot.dev/lib/#/c/ButtonStates) | [React](react/ButtonStates.tsx) · [Vue](vue/ButtonStates.vue) · [Svelte](svelte/ButtonStates.svelte) · [Angular](angular/ButtonStates.ts) · [Astro](astro/ButtonStates.astro) · [HTML](html/ButtonStates.html) |
| Sign-in buttons | [Open](https://okkernoot.dev/lib/#/c/SocialButtons) | [React](react/SocialButtons.tsx) · [Vue](vue/SocialButtons.vue) · [Svelte](svelte/SocialButtons.svelte) · [Angular](angular/SocialButtons.ts) · [Astro](astro/SocialButtons.astro) · [HTML](html/SocialButtons.html) |

### Actions

| Part | Try it | Code |
| --- | --- | --- |
| Hold to confirm | [Open](https://okkernoot.dev/lib/#/c/HoldToConfirm) | [React](react/HoldToConfirm.tsx) · [Vue](vue/HoldToConfirm.vue) · [Svelte](svelte/HoldToConfirm.svelte) · [Angular](angular/HoldToConfirm.ts) · [Astro](astro/HoldToConfirm.astro) · [HTML](html/HoldToConfirm.html) |
| Slide to confirm | [Open](https://okkernoot.dev/lib/#/c/SlideToConfirm) | [React](react/SlideToConfirm.tsx) · [Vue](vue/SlideToConfirm.vue) · [Svelte](svelte/SlideToConfirm.svelte) · [Angular](angular/SlideToConfirm.ts) · [Astro](astro/SlideToConfirm.astro) · [HTML](html/SlideToConfirm.html) |
| Floating actions | [Open](https://okkernoot.dev/lib/#/c/FloatingActions) | [React](react/FloatingActions.tsx) · [Vue](vue/FloatingActions.vue) · [Svelte](svelte/FloatingActions.svelte) · [Angular](angular/FloatingActions.ts) · [Astro](astro/FloatingActions.astro) · [HTML](html/FloatingActions.html) |
| Reactions | [Open](https://okkernoot.dev/lib/#/c/Reactions) | [React](react/Reactions.tsx) · [Vue](vue/Reactions.vue) · [Svelte](svelte/Reactions.svelte) · [Angular](angular/Reactions.ts) · [Astro](astro/Reactions.astro) · [HTML](html/Reactions.html) |
| Swipe actions | [Open](https://okkernoot.dev/lib/#/c/SwipeActions) | [React](react/SwipeActions.tsx) · [Vue](vue/SwipeActions.vue) · [Svelte](svelte/SwipeActions.svelte) · [Angular](angular/SwipeActions.ts) · [Astro](astro/SwipeActions.astro) · [HTML](html/SwipeActions.html) |
| Selection toolbar | [Open](https://okkernoot.dev/lib/#/c/SelectionToolbar) | [React](react/SelectionToolbar.tsx) · [Vue](vue/SelectionToolbar.vue) · [Svelte](svelte/SelectionToolbar.svelte) · [Angular](angular/SelectionToolbar.ts) · [Astro](astro/SelectionToolbar.astro) · [HTML](html/SelectionToolbar.html) |

### Forms

| Part | Try it | Code |
| --- | --- | --- |
| Input | [Open](https://okkernoot.dev/lib/#/c/Input) | [React](react/Input.tsx) · [Vue](vue/Input.vue) · [Svelte](svelte/Input.svelte) · [Angular](angular/Input.ts) · [Astro](astro/Input.astro) · [HTML](html/Input.html) |
| Input group | [Open](https://okkernoot.dev/lib/#/c/InputGroup) | [React](react/InputGroup.tsx) · [Vue](vue/InputGroup.vue) · [Svelte](svelte/InputGroup.svelte) · [Angular](angular/InputGroup.ts) · [Astro](astro/InputGroup.astro) · [HTML](html/InputGroup.html) |
| Form | [Open](https://okkernoot.dev/lib/#/c/FormFields) | [React](react/FormFields.tsx) · [Vue](vue/FormFields.vue) · [Svelte](svelte/FormFields.svelte) · [Angular](angular/FormFields.ts) · [Astro](astro/FormFields.astro) · [HTML](html/FormFields.html) |
| Select | [Open](https://okkernoot.dev/lib/#/c/Select) | [React](react/Select.tsx) · [Vue](vue/Select.vue) · [Svelte](svelte/Select.svelte) · [Angular](angular/Select.ts) · [Astro](astro/Select.astro) · [HTML](html/Select.html) |
| Combobox | [Open](https://okkernoot.dev/lib/#/c/Combobox) | [React](react/Combobox.tsx) · [Vue](vue/Combobox.vue) · [Svelte](svelte/Combobox.svelte) · [Angular](angular/Combobox.ts) · [Astro](astro/Combobox.astro) · [HTML](html/Combobox.html) |
| Multi select | [Open](https://okkernoot.dev/lib/#/c/MultiSelect) | [React](react/MultiSelect.tsx) · [Vue](vue/MultiSelect.vue) · [Svelte](svelte/MultiSelect.svelte) · [Angular](angular/MultiSelect.ts) · [Astro](astro/MultiSelect.astro) · [HTML](html/MultiSelect.html) |
| Checkbox | [Open](https://okkernoot.dev/lib/#/c/Checkbox) | [React](react/Checkbox.tsx) · [Vue](vue/Checkbox.vue) · [Svelte](svelte/Checkbox.svelte) · [Angular](angular/Checkbox.ts) · [Astro](astro/Checkbox.astro) · [HTML](html/Checkbox.html) |
| Toggle | [Open](https://okkernoot.dev/lib/#/c/Toggle) | [React](react/Toggle.tsx) · [Vue](vue/Toggle.vue) · [Svelte](svelte/Toggle.svelte) · [Angular](angular/Toggle.ts) · [Astro](astro/Toggle.astro) · [HTML](html/Toggle.html) |
| Segmented | [Open](https://okkernoot.dev/lib/#/c/Segmented) | [React](react/Segmented.tsx) · [Vue](vue/Segmented.vue) · [Svelte](svelte/Segmented.svelte) · [Angular](angular/Segmented.ts) · [Astro](astro/Segmented.astro) · [HTML](html/Segmented.html) |
| Slider | [Open](https://okkernoot.dev/lib/#/c/Slider) | [React](react/Slider.tsx) · [Vue](vue/Slider.vue) · [Svelte](svelte/Slider.svelte) · [Angular](angular/Slider.ts) · [Astro](astro/Slider.astro) · [HTML](html/Slider.html) |
| Range slider | [Open](https://okkernoot.dev/lib/#/c/RangeSlider) | [React](react/RangeSlider.tsx) · [Vue](vue/RangeSlider.vue) · [Svelte](svelte/RangeSlider.svelte) · [Angular](angular/RangeSlider.ts) · [Astro](astro/RangeSlider.astro) · [HTML](html/RangeSlider.html) |
| Number field | [Open](https://okkernoot.dev/lib/#/c/NumberField) | [React](react/NumberField.tsx) · [Vue](vue/NumberField.vue) · [Svelte](svelte/NumberField.svelte) · [Angular](angular/NumberField.ts) · [Astro](astro/NumberField.astro) · [HTML](html/NumberField.html) |
| Password field | [Open](https://okkernoot.dev/lib/#/c/PasswordField) | [React](react/PasswordField.tsx) · [Vue](vue/PasswordField.vue) · [Svelte](svelte/PasswordField.svelte) · [Angular](angular/PasswordField.ts) · [Astro](astro/PasswordField.astro) · [HTML](html/PasswordField.html) |
| Code input | [Open](https://okkernoot.dev/lib/#/c/OtpInput) | [React](react/OtpInput.tsx) · [Vue](vue/OtpInput.vue) · [Svelte](svelte/OtpInput.svelte) · [Angular](angular/OtpInput.ts) · [Astro](astro/OtpInput.astro) · [HTML](html/OtpInput.html) |
| Tag input | [Open](https://okkernoot.dev/lib/#/c/TagInput) | [React](react/TagInput.tsx) · [Vue](vue/TagInput.vue) · [Svelte](svelte/TagInput.svelte) · [Angular](angular/TagInput.ts) · [Astro](astro/TagInput.astro) · [HTML](html/TagInput.html) |
| Mention input | [Open](https://okkernoot.dev/lib/#/c/MentionInput) | [React](react/MentionInput.tsx) · [Vue](vue/MentionInput.vue) · [Svelte](svelte/MentionInput.svelte) · [Angular](angular/MentionInput.ts) · [Astro](astro/MentionInput.astro) · [HTML](html/MentionInput.html) |
| Rating | [Open](https://okkernoot.dev/lib/#/c/Rating) | [React](react/Rating.tsx) · [Vue](vue/Rating.vue) · [Svelte](svelte/Rating.svelte) · [Angular](angular/Rating.ts) · [Astro](astro/Rating.astro) · [HTML](html/Rating.html) |
| Color picker | [Open](https://okkernoot.dev/lib/#/c/ColorPicker) | [React](react/ColorPicker.tsx) · [Vue](vue/ColorPicker.vue) · [Svelte](svelte/ColorPicker.svelte) · [Angular](angular/ColorPicker.ts) · [Astro](astro/ColorPicker.astro) · [HTML](html/ColorPicker.html) |
| Time picker | [Open](https://okkernoot.dev/lib/#/c/TimePicker) | [React](react/TimePicker.tsx) · [Vue](vue/TimePicker.vue) · [Svelte](svelte/TimePicker.svelte) · [Angular](angular/TimePicker.ts) · [Astro](astro/TimePicker.astro) · [HTML](html/TimePicker.html) |
| Choice cards | [Open](https://okkernoot.dev/lib/#/c/ChoiceCards) | [React](react/ChoiceCards.tsx) · [Vue](vue/ChoiceCards.vue) · [Svelte](svelte/ChoiceCards.svelte) · [Angular](angular/ChoiceCards.ts) · [Astro](astro/ChoiceCards.astro) · [HTML](html/ChoiceCards.html) |
| Icon picker | [Open](https://okkernoot.dev/lib/#/c/IconPicker) | [React](react/IconPicker.tsx) · [Vue](vue/IconPicker.vue) · [Svelte](svelte/IconPicker.svelte) · [Angular](angular/IconPicker.ts) · [Astro](astro/IconPicker.astro) · [HTML](html/IconPicker.html) |
| Provider picker | [Open](https://okkernoot.dev/lib/#/c/ProviderPicker) | [React](react/ProviderPicker.tsx) · [Vue](vue/ProviderPicker.vue) · [Svelte](svelte/ProviderPicker.svelte) · [Angular](angular/ProviderPicker.ts) · [Astro](astro/ProviderPicker.astro) · [HTML](html/ProviderPicker.html) |
| Look picker | [Open](https://okkernoot.dev/lib/#/c/StyleChooser) | [React](react/StyleChooser.tsx) · [Vue](vue/StyleChooser.vue) · [Svelte](svelte/StyleChooser.svelte) · [Angular](angular/StyleChooser.ts) · [Astro](astro/StyleChooser.astro) · [HTML](html/StyleChooser.html) |
| Upload | [Open](https://okkernoot.dev/lib/#/c/Upload) | [React](react/Upload.tsx) · [Vue](vue/Upload.vue) · [Svelte](svelte/Upload.svelte) · [Angular](angular/Upload.ts) · [Astro](astro/Upload.astro) · [HTML](html/Upload.html) |
| Avatar upload | [Open](https://okkernoot.dev/lib/#/c/AvatarUpload) | [React](react/AvatarUpload.tsx) · [Vue](vue/AvatarUpload.vue) · [Svelte](svelte/AvatarUpload.svelte) · [Angular](angular/AvatarUpload.ts) · [Astro](astro/AvatarUpload.astro) · [HTML](html/AvatarUpload.html) |
| Editable field | [Open](https://okkernoot.dev/lib/#/c/EditableField) | [React](react/EditableField.tsx) · [Vue](vue/EditableField.vue) · [Svelte](svelte/EditableField.svelte) · [Angular](angular/EditableField.ts) · [Astro](astro/EditableField.astro) · [HTML](html/EditableField.html) |
| Expanding search | [Open](https://okkernoot.dev/lib/#/c/ExpandingSearch) | [React](react/ExpandingSearch.tsx) · [Vue](vue/ExpandingSearch.vue) · [Svelte](svelte/ExpandingSearch.svelte) · [Angular](angular/ExpandingSearch.ts) · [Astro](astro/ExpandingSearch.astro) · [HTML](html/ExpandingSearch.html) |
| Shortcut recorder | [Open](https://okkernoot.dev/lib/#/c/ShortcutRecorder) | [React](react/ShortcutRecorder.tsx) · [Vue](vue/ShortcutRecorder.vue) · [Svelte](svelte/ShortcutRecorder.svelte) · [Angular](angular/ShortcutRecorder.ts) · [Astro](astro/ShortcutRecorder.astro) · [HTML](html/ShortcutRecorder.html) |
| Billing toggle | [Open](https://okkernoot.dev/lib/#/c/BillingToggle) | [React](react/BillingToggle.tsx) · [Vue](vue/BillingToggle.vue) · [Svelte](svelte/BillingToggle.svelte) · [Angular](angular/BillingToggle.ts) · [Astro](astro/BillingToggle.astro) · [HTML](html/BillingToggle.html) |
| Date picker | [Open](https://okkernoot.dev/lib/#/c/DatePicker) | [React](react/DatePicker.tsx) · [Vue](vue/DatePicker.vue) · [Svelte](svelte/DatePicker.svelte) · [Angular](angular/DatePicker.ts) · [Astro](astro/DatePicker.astro) · [HTML](html/DatePicker.html) |
| Text field that grows | [Open](https://okkernoot.dev/lib/#/c/Textarea) | [React](react/Textarea.tsx) · [Vue](vue/Textarea.vue) · [Svelte](svelte/Textarea.svelte) · [Angular](angular/Textarea.ts) · [Astro](astro/Textarea.astro) · [HTML](html/Textarea.html) |
| Radio group | [Open](https://okkernoot.dev/lib/#/c/RadioGroup) | [React](react/RadioGroup.tsx) · [Vue](vue/RadioGroup.vue) · [Svelte](svelte/RadioGroup.svelte) · [Angular](angular/RadioGroup.ts) · [Astro](astro/RadioGroup.astro) · [HTML](html/RadioGroup.html) |

### Navigation

| Part | Try it | Code |
| --- | --- | --- |
| Tabs | [Open](https://okkernoot.dev/lib/#/c/Tabs) | [React](react/Tabs.tsx) · [Vue](vue/Tabs.vue) · [Svelte](svelte/Tabs.svelte) · [Angular](angular/Tabs.ts) · [Astro](astro/Tabs.astro) · [HTML](html/Tabs.html) |
| Breadcrumb | [Open](https://okkernoot.dev/lib/#/c/Breadcrumb) | [React](react/Breadcrumb.tsx) · [Vue](vue/Breadcrumb.vue) · [Svelte](svelte/Breadcrumb.svelte) · [Angular](angular/Breadcrumb.ts) · [Astro](astro/Breadcrumb.astro) · [HTML](html/Breadcrumb.html) |
| Pagination | [Open](https://okkernoot.dev/lib/#/c/Pagination) | [React](react/Pagination.tsx) · [Vue](vue/Pagination.vue) · [Svelte](svelte/Pagination.svelte) · [Angular](angular/Pagination.ts) · [Astro](astro/Pagination.astro) · [HTML](html/Pagination.html) |
| Menubar | [Open](https://okkernoot.dev/lib/#/c/Menubar) | [React](react/Menubar.tsx) · [Vue](vue/Menubar.vue) · [Svelte](svelte/Menubar.svelte) · [Angular](angular/Menubar.ts) · [Astro](astro/Menubar.astro) · [HTML](html/Menubar.html) |
| Sidebar | [Open](https://okkernoot.dev/lib/#/c/Sidebar) | [React](react/Sidebar.tsx) · [Vue](vue/Sidebar.vue) · [Svelte](svelte/Sidebar.svelte) · [Angular](angular/Sidebar.ts) · [Astro](astro/Sidebar.astro) · [HTML](html/Sidebar.html) |
| Team switcher | [Open](https://okkernoot.dev/lib/#/c/TeamSwitcher) | [React](react/TeamSwitcher.tsx) · [Vue](vue/TeamSwitcher.vue) · [Svelte](svelte/TeamSwitcher.svelte) · [Angular](angular/TeamSwitcher.ts) · [Astro](astro/TeamSwitcher.astro) · [HTML](html/TeamSwitcher.html) |
| Table of contents | [Open](https://okkernoot.dev/lib/#/c/TableOfContents) | [React](react/TableOfContents.tsx) · [Vue](vue/TableOfContents.vue) · [Svelte](svelte/TableOfContents.svelte) · [Angular](angular/TableOfContents.ts) · [Astro](astro/TableOfContents.astro) · [HTML](html/TableOfContents.html) |
| Dock | [Open](https://okkernoot.dev/lib/#/c/Dock) | [React](react/Dock.tsx) · [Vue](vue/Dock.vue) · [Svelte](svelte/Dock.svelte) · [Angular](angular/Dock.ts) · [Astro](astro/Dock.astro) · [HTML](html/Dock.html) |
| Steps | [Open](https://okkernoot.dev/lib/#/c/Steps) | [React](react/Steps.tsx) · [Vue](vue/Steps.vue) · [Svelte](svelte/Steps.svelte) · [Angular](angular/Steps.ts) · [Astro](astro/Steps.astro) · [HTML](html/Steps.html) |
| Tree view | [Open](https://okkernoot.dev/lib/#/c/TreeView) | [React](react/TreeView.tsx) · [Vue](vue/TreeView.vue) · [Svelte](svelte/TreeView.svelte) · [Angular](angular/TreeView.ts) · [Astro](astro/TreeView.astro) · [HTML](html/TreeView.html) |
| Right menu | [Open](https://okkernoot.dev/lib/#/c/RightMenu) | [React](react/RightMenu.tsx) · [Vue](vue/RightMenu.vue) · [Svelte](svelte/RightMenu.svelte) · [Angular](angular/RightMenu.ts) · [Astro](astro/RightMenu.astro) · [HTML](html/RightMenu.html) |

### Overlays

| Part | Try it | Code |
| --- | --- | --- |
| Dialog | [Open](https://okkernoot.dev/lib/#/c/Dialog) | [React](react/Dialog.tsx) · [Vue](vue/Dialog.vue) · [Svelte](svelte/Dialog.svelte) · [Angular](angular/Dialog.ts) · [Astro](astro/Dialog.astro) · [HTML](html/Dialog.html) |
| Drawer | [Open](https://okkernoot.dev/lib/#/c/Drawer) | [React](react/Drawer.tsx) · [Vue](vue/Drawer.vue) · [Svelte](svelte/Drawer.svelte) · [Angular](angular/Drawer.ts) · [Astro](astro/Drawer.astro) · [HTML](html/Drawer.html) |
| Side panel | [Open](https://okkernoot.dev/lib/#/c/SidePanel) | [React](react/SidePanel.tsx) · [Vue](vue/SidePanel.vue) · [Svelte](svelte/SidePanel.svelte) · [Angular](angular/SidePanel.ts) · [Astro](astro/SidePanel.astro) · [HTML](html/SidePanel.html) |
| Popover | [Open](https://okkernoot.dev/lib/#/c/Popover) | [React](react/Popover.tsx) · [Vue](vue/Popover.vue) · [Svelte](svelte/Popover.svelte) · [Angular](angular/Popover.ts) · [Astro](astro/Popover.astro) · [HTML](html/Popover.html) |
| Hover card | [Open](https://okkernoot.dev/lib/#/c/HoverCard) | [React](react/HoverCard.tsx) · [Vue](vue/HoverCard.vue) · [Svelte](svelte/HoverCard.svelte) · [Angular](angular/HoverCard.ts) · [Astro](astro/HoverCard.astro) · [HTML](html/HoverCard.html) |
| Menu | [Open](https://okkernoot.dev/lib/#/c/Menu) | [React](react/Menu.tsx) · [Vue](vue/Menu.vue) · [Svelte](svelte/Menu.svelte) · [Angular](angular/Menu.ts) · [Astro](astro/Menu.astro) · [HTML](html/Menu.html) |
| Context menu | [Open](https://okkernoot.dev/lib/#/c/ContextMenu) | [React](react/ContextMenu.tsx) · [Vue](vue/ContextMenu.vue) · [Svelte](svelte/ContextMenu.svelte) · [Angular](angular/ContextMenu.ts) · [Astro](astro/ContextMenu.astro) · [HTML](html/ContextMenu.html) |
| User menu | [Open](https://okkernoot.dev/lib/#/c/UserMenu) | [React](react/UserMenu.tsx) · [Vue](vue/UserMenu.vue) · [Svelte](svelte/UserMenu.svelte) · [Angular](angular/UserMenu.ts) · [Astro](astro/UserMenu.astro) · [HTML](html/UserMenu.html) |
| Command palette | [Open](https://okkernoot.dev/lib/#/c/CommandPalette) | [React](react/CommandPalette.tsx) · [Vue](vue/CommandPalette.vue) · [Svelte](svelte/CommandPalette.svelte) · [Angular](angular/CommandPalette.ts) · [Astro](astro/CommandPalette.astro) · [HTML](html/CommandPalette.html) |
| Confirm popover | [Open](https://okkernoot.dev/lib/#/c/ConfirmPopover) | [React](react/ConfirmPopover.tsx) · [Vue](vue/ConfirmPopover.vue) · [Svelte](svelte/ConfirmPopover.svelte) · [Angular](angular/ConfirmPopover.ts) · [Astro](astro/ConfirmPopover.astro) · [HTML](html/ConfirmPopover.html) |
| Share dialog | [Open](https://okkernoot.dev/lib/#/c/ShareDialog) | [React](react/ShareDialog.tsx) · [Vue](vue/ShareDialog.vue) · [Svelte](svelte/ShareDialog.svelte) · [Angular](angular/ShareDialog.ts) · [Astro](astro/ShareDialog.astro) · [HTML](html/ShareDialog.html) |
| Form panel | [Open](https://okkernoot.dev/lib/#/c/FormPanel) | [React](react/FormPanel.tsx) · [Vue](vue/FormPanel.vue) · [Svelte](svelte/FormPanel.svelte) · [Angular](angular/FormPanel.ts) · [Astro](astro/FormPanel.astro) · [HTML](html/FormPanel.html) |
| Shortcut sheet | [Open](https://okkernoot.dev/lib/#/c/ShortcutSheet) | [React](react/ShortcutSheet.tsx) · [Vue](vue/ShortcutSheet.vue) · [Svelte](svelte/ShortcutSheet.svelte) · [Angular](angular/ShortcutSheet.ts) · [Astro](astro/ShortcutSheet.astro) · [HTML](html/ShortcutSheet.html) |
| Toast | [Open](https://okkernoot.dev/lib/#/c/Toast) | [React](react/Toast.tsx) · [Vue](vue/Toast.vue) · [Svelte](svelte/Toast.svelte) · [Angular](angular/Toast.ts) · [Astro](astro/Toast.astro) · [HTML](html/Toast.html) |
| Toast stack | [Open](https://okkernoot.dev/lib/#/c/ToastStack) | [React](react/ToastStack.tsx) · [Vue](vue/ToastStack.vue) · [Svelte](svelte/ToastStack.svelte) · [Angular](angular/ToastStack.ts) · [Astro](astro/ToastStack.astro) · [HTML](html/ToastStack.html) |

### Status

| Part | Try it | Code |
| --- | --- | --- |
| Alert | [Open](https://okkernoot.dev/lib/#/c/Alert) | [React](react/Alert.tsx) · [Vue](vue/Alert.vue) · [Svelte](svelte/Alert.svelte) · [Angular](angular/Alert.ts) · [Astro](astro/Alert.astro) · [HTML](html/Alert.html) |
| Progress | [Open](https://okkernoot.dev/lib/#/c/Progress) | [React](react/Progress.tsx) · [Vue](vue/Progress.vue) · [Svelte](svelte/Progress.svelte) · [Angular](angular/Progress.ts) · [Astro](astro/Progress.astro) · [HTML](html/Progress.html) |
| Tick progress | [Open](https://okkernoot.dev/lib/#/c/TickProgress) | [React](react/TickProgress.tsx) · [Vue](vue/TickProgress.vue) · [Svelte](svelte/TickProgress.svelte) · [Angular](angular/TickProgress.ts) · [Astro](astro/TickProgress.astro) · [HTML](html/TickProgress.html) |
| Progress rings | [Open](https://okkernoot.dev/lib/#/c/Rings) | [React](react/Rings.tsx) · [Vue](vue/Rings.vue) · [Svelte](svelte/Rings.svelte) · [Angular](angular/Rings.ts) · [Astro](astro/Rings.astro) · [HTML](html/Rings.html) |
| Status tiles | [Open](https://okkernoot.dev/lib/#/c/StatusTiles) | [React](react/StatusTiles.tsx) · [Vue](vue/StatusTiles.vue) · [Svelte](svelte/StatusTiles.svelte) · [Angular](angular/StatusTiles.ts) · [Astro](astro/StatusTiles.astro) · [HTML](html/StatusTiles.html) |
| Uptime status | [Open](https://okkernoot.dev/lib/#/c/UptimeStatus) | [React](react/UptimeStatus.tsx) · [Vue](vue/UptimeStatus.vue) · [Svelte](svelte/UptimeStatus.svelte) · [Angular](angular/UptimeStatus.ts) · [Astro](astro/UptimeStatus.astro) · [HTML](html/UptimeStatus.html) |
| Countdown | [Open](https://okkernoot.dev/lib/#/c/Countdown) | [React](react/Countdown.tsx) · [Vue](vue/Countdown.vue) · [Svelte](svelte/Countdown.svelte) · [Angular](angular/Countdown.ts) · [Astro](astro/Countdown.astro) · [HTML](html/Countdown.html) |
| Text loaders | [Open](https://okkernoot.dev/lib/#/c/TextLoaders) | [React](react/TextLoaders.tsx) · [Vue](vue/TextLoaders.vue) · [Svelte](svelte/TextLoaders.svelte) · [Angular](angular/TextLoaders.ts) · [Astro](astro/TextLoaders.astro) · [HTML](html/TextLoaders.html) |
| Spinners | [Open](https://okkernoot.dev/lib/#/c/Spinner) | [React](react/Spinner.tsx) · [Vue](vue/Spinner.vue) · [Svelte](svelte/Spinner.svelte) · [Angular](angular/Spinner.ts) · [Astro](astro/Spinner.astro) · [HTML](html/Spinner.html) |

### People

| Part | Try it | Code |
| --- | --- | --- |
| Avatars | [Open](https://okkernoot.dev/lib/#/c/Avatars) | [React](react/Avatars.tsx) · [Vue](vue/Avatars.vue) · [Svelte](svelte/Avatars.svelte) · [Angular](angular/Avatars.ts) · [Astro](astro/Avatars.astro) · [HTML](html/Avatars.html) |
| Profile | [Open](https://okkernoot.dev/lib/#/c/Profile) | [React](react/Profile.tsx) · [Vue](vue/Profile.vue) · [Svelte](svelte/Profile.svelte) · [Angular](angular/Profile.ts) · [Astro](astro/Profile.astro) · [HTML](html/Profile.html) |
| Team | [Open](https://okkernoot.dev/lib/#/c/Team) | [React](react/Team.tsx) · [Vue](vue/Team.vue) · [Svelte](svelte/Team.svelte) · [Angular](angular/Team.ts) · [Astro](astro/Team.astro) · [HTML](html/Team.html) |
| Comments | [Open](https://okkernoot.dev/lib/#/c/Comments) | [React](react/Comments.tsx) · [Vue](vue/Comments.vue) · [Svelte](svelte/Comments.svelte) · [Angular](angular/Comments.ts) · [Astro](astro/Comments.astro) · [HTML](html/Comments.html) |
| Notifications | [Open](https://okkernoot.dev/lib/#/c/Notifications) | [React](react/Notifications.tsx) · [Vue](vue/Notifications.vue) · [Svelte](svelte/Notifications.svelte) · [Angular](angular/Notifications.ts) · [Astro](astro/Notifications.astro) · [HTML](html/Notifications.html) |
| X profile card | [Open](https://okkernoot.dev/lib/#/c/XProfile) | [React](react/XProfile.tsx) · [Vue](vue/XProfile.vue) · [Svelte](svelte/XProfile.svelte) · [Angular](angular/XProfile.ts) · [Astro](astro/XProfile.astro) · [HTML](html/XProfile.html) |

### Charts

| Part | Try it | Code |
| --- | --- | --- |
| Line chart | [Open](https://okkernoot.dev/lib/#/c/LineChart) | [React](react/LineChart.tsx) · [Vue](vue/LineChart.vue) · [Svelte](svelte/LineChart.svelte) · [Angular](angular/LineChart.ts) · [Astro](astro/LineChart.astro) · [HTML](html/LineChart.html) |
| Compare lines | [Open](https://okkernoot.dev/lib/#/c/CompareLines) | [React](react/CompareLines.tsx) · [Vue](vue/CompareLines.vue) · [Svelte](svelte/CompareLines.svelte) · [Angular](angular/CompareLines.ts) · [Astro](astro/CompareLines.astro) · [HTML](html/CompareLines.html) |
| Bar chart | [Open](https://okkernoot.dev/lib/#/c/BarChart) | [React](react/BarChart.tsx) · [Vue](vue/BarChart.vue) · [Svelte](svelte/BarChart.svelte) · [Angular](angular/BarChart.ts) · [Astro](astro/BarChart.astro) · [HTML](html/BarChart.html) |
| Step bars | [Open](https://okkernoot.dev/lib/#/c/StepBars) | [React](react/StepBars.tsx) · [Vue](vue/StepBars.vue) · [Svelte](svelte/StepBars.svelte) · [Angular](angular/StepBars.ts) · [Astro](astro/StepBars.astro) · [HTML](html/StepBars.html) |
| Sparkline | [Open](https://okkernoot.dev/lib/#/c/Sparkline) | [React](react/Sparkline.tsx) · [Vue](vue/Sparkline.vue) · [Svelte](svelte/Sparkline.svelte) · [Angular](angular/Sparkline.ts) · [Astro](astro/Sparkline.astro) · [HTML](html/Sparkline.html) |
| Donut chart | [Open](https://okkernoot.dev/lib/#/c/DonutChart) | [React](react/DonutChart.tsx) · [Vue](vue/DonutChart.vue) · [Svelte](svelte/DonutChart.svelte) · [Angular](angular/DonutChart.ts) · [Astro](astro/DonutChart.astro) · [HTML](html/DonutChart.html) |
| Dial gauge | [Open](https://okkernoot.dev/lib/#/c/Gauge) | [React](react/Gauge.tsx) · [Vue](vue/Gauge.vue) · [Svelte](svelte/Gauge.svelte) · [Angular](angular/Gauge.ts) · [Astro](astro/Gauge.astro) · [HTML](html/Gauge.html) |
| Score ring | [Open](https://okkernoot.dev/lib/#/c/ScoreRing) | [React](react/ScoreRing.tsx) · [Vue](vue/ScoreRing.vue) · [Svelte](svelte/ScoreRing.svelte) · [Angular](angular/ScoreRing.ts) · [Astro](astro/ScoreRing.astro) · [HTML](html/ScoreRing.html) |
| Radar chart | [Open](https://okkernoot.dev/lib/#/c/RadarChart) | [React](react/RadarChart.tsx) · [Vue](vue/RadarChart.vue) · [Svelte](svelte/RadarChart.svelte) · [Angular](angular/RadarChart.ts) · [Astro](astro/RadarChart.astro) · [HTML](html/RadarChart.html) |
| Scatter chart | [Open](https://okkernoot.dev/lib/#/c/ScatterChart) | [React](react/ScatterChart.tsx) · [Vue](vue/ScatterChart.vue) · [Svelte](svelte/ScatterChart.svelte) · [Angular](angular/ScatterChart.ts) · [Astro](astro/ScatterChart.astro) · [HTML](html/ScatterChart.html) |
| Funnel chart | [Open](https://okkernoot.dev/lib/#/c/FunnelChart) | [React](react/FunnelChart.tsx) · [Vue](vue/FunnelChart.vue) · [Svelte](svelte/FunnelChart.svelte) · [Angular](angular/FunnelChart.ts) · [Astro](astro/FunnelChart.astro) · [HTML](html/FunnelChart.html) |
| Activity heatmap | [Open](https://okkernoot.dev/lib/#/c/ActivityHeatmap) | [React](react/ActivityHeatmap.tsx) · [Vue](vue/ActivityHeatmap.vue) · [Svelte](svelte/ActivityHeatmap.svelte) · [Angular](angular/ActivityHeatmap.ts) · [Astro](astro/ActivityHeatmap.astro) · [HTML](html/ActivityHeatmap.html) |

### Data

| Part | Try it | Code |
| --- | --- | --- |
| Table | [Open](https://okkernoot.dev/lib/#/c/Table) | [React](react/Table.tsx) · [Vue](vue/Table.vue) · [Svelte](svelte/Table.svelte) · [Angular](angular/Table.ts) · [Astro](astro/Table.astro) · [HTML](html/Table.html) |
| Data table | [Open](https://okkernoot.dev/lib/#/c/DataTable) | [React](react/DataTable.tsx) · [Vue](vue/DataTable.vue) · [Svelte](svelte/DataTable.svelte) · [Angular](angular/DataTable.ts) · [Astro](astro/DataTable.astro) · [HTML](html/DataTable.html) |
| Sortable list | [Open](https://okkernoot.dev/lib/#/c/SortableList) | [React](react/SortableList.tsx) · [Vue](vue/SortableList.vue) · [Svelte](svelte/SortableList.svelte) · [Angular](angular/SortableList.ts) · [Astro](astro/SortableList.astro) · [HTML](html/SortableList.html) |
| Filter bar | [Open](https://okkernoot.dev/lib/#/c/FilterBar) | [React](react/FilterBar.tsx) · [Vue](vue/FilterBar.vue) · [Svelte](svelte/FilterBar.svelte) · [Angular](angular/FilterBar.ts) · [Astro](astro/FilterBar.astro) · [HTML](html/FilterBar.html) |
| JSON viewer | [Open](https://okkernoot.dev/lib/#/c/JsonViewer) | [React](react/JsonViewer.tsx) · [Vue](vue/JsonViewer.vue) · [Svelte](svelte/JsonViewer.svelte) · [Angular](angular/JsonViewer.ts) · [Astro](astro/JsonViewer.astro) · [HTML](html/JsonViewer.html) |
| Properties | [Open](https://okkernoot.dev/lib/#/c/Properties) | [React](react/Properties.tsx) · [Vue](vue/Properties.vue) · [Svelte](svelte/Properties.svelte) · [Angular](angular/Properties.ts) · [Astro](astro/Properties.astro) · [HTML](html/Properties.html) |
| Overview list | [Open](https://okkernoot.dev/lib/#/c/OverviewList) | [React](react/OverviewList.tsx) · [Vue](vue/OverviewList.vue) · [Svelte](svelte/OverviewList.svelte) · [Angular](angular/OverviewList.ts) · [Astro](astro/OverviewList.astro) · [HTML](html/OverviewList.html) |
| Stats | [Open](https://okkernoot.dev/lib/#/c/Stats) | [React](react/Stats.tsx) · [Vue](vue/Stats.vue) · [Svelte](svelte/Stats.svelte) · [Angular](angular/Stats.ts) · [Astro](astro/Stats.astro) · [HTML](html/Stats.html) |
| Metric ticker | [Open](https://okkernoot.dev/lib/#/c/MetricTicker) | [React](react/MetricTicker.tsx) · [Vue](vue/MetricTicker.vue) · [Svelte](svelte/MetricTicker.svelte) · [Angular](angular/MetricTicker.ts) · [Astro](astro/MetricTicker.astro) · [HTML](html/MetricTicker.html) |
| Metric trio | [Open](https://okkernoot.dev/lib/#/c/MetricTrio) | [React](react/MetricTrio.tsx) · [Vue](vue/MetricTrio.vue) · [Svelte](svelte/MetricTrio.svelte) · [Angular](angular/MetricTrio.ts) · [Astro](astro/MetricTrio.astro) · [HTML](html/MetricTrio.html) |
| View switch | [Open](https://okkernoot.dev/lib/#/c/ViewSwitch) | [React](react/ViewSwitch.tsx) · [Vue](vue/ViewSwitch.vue) · [Svelte](svelte/ViewSwitch.svelte) · [Angular](angular/ViewSwitch.ts) · [Astro](astro/ViewSwitch.astro) · [HTML](html/ViewSwitch.html) |
| Rows with an action | [Open](https://okkernoot.dev/lib/#/c/ItemList) | [React](react/ItemList.tsx) · [Vue](vue/ItemList.vue) · [Svelte](svelte/ItemList.svelte) · [Angular](angular/ItemList.ts) · [Astro](astro/ItemList.astro) · [HTML](html/ItemList.html) |

### Cards

| Part | Try it | Code |
| --- | --- | --- |
| Wallet stack | [Open](https://okkernoot.dev/lib/#/c/WalletStack) | [React](react/WalletStack.tsx) · [Vue](vue/WalletStack.vue) · [Svelte](svelte/WalletStack.svelte) · [Angular](angular/WalletStack.ts) · [Astro](astro/WalletStack.astro) · [HTML](html/WalletStack.html) |
| Card stack | [Open](https://okkernoot.dev/lib/#/c/CardStack) | [React](react/CardStack.tsx) · [Vue](vue/CardStack.vue) · [Svelte](svelte/CardStack.svelte) · [Angular](angular/CardStack.ts) · [Astro](astro/CardStack.astro) · [HTML](html/CardStack.html) |
| Boarding pass | [Open](https://okkernoot.dev/lib/#/c/BoardingPass) | [React](react/BoardingPass.tsx) · [Vue](vue/BoardingPass.vue) · [Svelte](svelte/BoardingPass.svelte) · [Angular](angular/BoardingPass.ts) · [Astro](astro/BoardingPass.astro) · [HTML](html/BoardingPass.html) |

### Media

| Part | Try it | Code |
| --- | --- | --- |
| Media player | [Open](https://okkernoot.dev/lib/#/c/MediaPlayer) | [React](react/MediaPlayer.tsx) · [Vue](vue/MediaPlayer.vue) · [Svelte](svelte/MediaPlayer.svelte) · [Angular](angular/MediaPlayer.ts) · [Astro](astro/MediaPlayer.astro) · [HTML](html/MediaPlayer.html) |
| Carousel | [Open](https://okkernoot.dev/lib/#/c/Carousel) | [React](react/Carousel.tsx) · [Vue](vue/Carousel.vue) · [Svelte](svelte/Carousel.svelte) · [Angular](angular/Carousel.ts) · [Astro](astro/Carousel.astro) · [HTML](html/Carousel.html) |
| Image compare | [Open](https://okkernoot.dev/lib/#/c/ImageCompare) | [React](react/ImageCompare.tsx) · [Vue](vue/ImageCompare.vue) · [Svelte](svelte/ImageCompare.svelte) · [Angular](angular/ImageCompare.ts) · [Astro](astro/ImageCompare.astro) · [HTML](html/ImageCompare.html) |
| Lightbox | [Open](https://okkernoot.dev/lib/#/c/Lightbox) | [React](react/Lightbox.tsx) · [Vue](vue/Lightbox.vue) · [Svelte](svelte/Lightbox.svelte) · [Angular](angular/Lightbox.ts) · [Astro](astro/Lightbox.astro) · [HTML](html/Lightbox.html) |
| Browser frames | [Open](https://okkernoot.dev/lib/#/c/DummyBrowser) | [React](react/DummyBrowser.tsx) · [Vue](vue/DummyBrowser.vue) · [Svelte](svelte/DummyBrowser.svelte) · [Angular](angular/DummyBrowser.ts) · [Astro](astro/DummyBrowser.astro) · [HTML](html/DummyBrowser.html) |
| Embed | [Open](https://okkernoot.dev/lib/#/c/Embed) | [React](react/Embed.tsx) · [Vue](vue/Embed.vue) · [Svelte](svelte/Embed.svelte) · [Angular](angular/Embed.ts) · [Astro](astro/Embed.astro) · [HTML](html/Embed.html) |

### Devices

| Part | Try it | Code |
| --- | --- | --- |
| Mood light | [Open](https://okkernoot.dev/lib/#/c/MoodLight) | [React](react/MoodLight.tsx) · [Vue](vue/MoodLight.vue) · [Svelte](svelte/MoodLight.svelte) · [Angular](angular/MoodLight.ts) · [Astro](astro/MoodLight.astro) · [HTML](html/MoodLight.html) |

### Writing

| Part | Try it | Code |
| --- | --- | --- |
| Editor | [Open](https://okkernoot.dev/lib/#/c/Editor) | [React](react/Editor.tsx) · [Vue](vue/Editor.vue) · [Svelte](svelte/Editor.svelte) · [Angular](angular/Editor.ts) · [Astro](astro/Editor.astro) · [HTML](html/Editor.html) |
| Link preview | [Open](https://okkernoot.dev/lib/#/c/LinkPreview) | [React](react/LinkPreview.tsx) · [Vue](vue/LinkPreview.vue) · [Svelte](svelte/LinkPreview.svelte) · [Angular](angular/LinkPreview.ts) · [Astro](astro/LinkPreview.astro) · [HTML](html/LinkPreview.html) |
| Code block | [Open](https://okkernoot.dev/lib/#/c/CodeBlock) | [React](react/CodeBlock.tsx) · [Vue](vue/CodeBlock.vue) · [Svelte](svelte/CodeBlock.svelte) · [Angular](angular/CodeBlock.ts) · [Astro](astro/CodeBlock.astro) · [HTML](html/CodeBlock.html) |
| Expandable text | [Open](https://okkernoot.dev/lib/#/c/ExpandableText) | [React](react/ExpandableText.tsx) · [Vue](vue/ExpandableText.vue) · [Svelte](svelte/ExpandableText.svelte) · [Angular](angular/ExpandableText.ts) · [Astro](astro/ExpandableText.astro) · [HTML](html/ExpandableText.html) |
| To-do list | [Open](https://okkernoot.dev/lib/#/c/Todo) | [React](react/Todo.tsx) · [Vue](vue/Todo.vue) · [Svelte](svelte/Todo.svelte) · [Angular](angular/Todo.ts) · [Astro](astro/Todo.astro) · [HTML](html/Todo.html) |
| Timeline | [Open](https://okkernoot.dev/lib/#/c/Timeline) | [React](react/Timeline.tsx) · [Vue](vue/Timeline.vue) · [Svelte](svelte/Timeline.svelte) · [Angular](angular/Timeline.ts) · [Astro](astro/Timeline.astro) · [HTML](html/Timeline.html) |
| Install command tabs | [Open](https://okkernoot.dev/lib/#/c/InstallTabs) | [React](react/InstallTabs.tsx) · [Vue](vue/InstallTabs.vue) · [Svelte](svelte/InstallTabs.svelte) · [Angular](angular/InstallTabs.ts) · [Astro](astro/InstallTabs.astro) · [HTML](html/InstallTabs.html) |

### Layout

| Part | Try it | Code |
| --- | --- | --- |
| Accordion | [Open](https://okkernoot.dev/lib/#/c/Accordion) | [React](react/Accordion.tsx) · [Vue](vue/Accordion.vue) · [Svelte](svelte/Accordion.svelte) · [Angular](angular/Accordion.ts) · [Astro](astro/Accordion.astro) · [HTML](html/Accordion.html) |
| Resizable panels | [Open](https://okkernoot.dev/lib/#/c/ResizablePanels) | [React](react/ResizablePanels.tsx) · [Vue](vue/ResizablePanels.vue) · [Svelte](svelte/ResizablePanels.svelte) · [Angular](angular/ResizablePanels.ts) · [Astro](astro/ResizablePanels.astro) · [HTML](html/ResizablePanels.html) |
| Scroll area | [Open](https://okkernoot.dev/lib/#/c/ScrollArea) | [React](react/ScrollArea.tsx) · [Vue](vue/ScrollArea.vue) · [Svelte](svelte/ScrollArea.svelte) · [Angular](angular/ScrollArea.ts) · [Astro](astro/ScrollArea.astro) · [HTML](html/ScrollArea.html) |
| Separator | [Open](https://okkernoot.dev/lib/#/c/Separator) | [React](react/Separator.tsx) · [Vue](vue/Separator.vue) · [Svelte](svelte/Separator.svelte) · [Angular](angular/Separator.ts) · [Astro](astro/Separator.astro) · [HTML](html/Separator.html) |
| Right to left | [Open](https://okkernoot.dev/lib/#/c/RightToLeft) | [React](react/RightToLeft.tsx) · [Vue](vue/RightToLeft.vue) · [Svelte](svelte/RightToLeft.svelte) · [Angular](angular/RightToLeft.ts) · [Astro](astro/RightToLeft.astro) · [HTML](html/RightToLeft.html) |
| Fold open | [Open](https://okkernoot.dev/lib/#/c/Collapsible) | [React](react/Collapsible.tsx) · [Vue](vue/Collapsible.vue) · [Svelte](svelte/Collapsible.svelte) · [Angular](angular/Collapsible.ts) · [Astro](astro/Collapsible.astro) · [HTML](html/Collapsible.html) |

### Emoji

| Part | Try it | Code |
| --- | --- | --- |
| 3D emoji | [Open](https://okkernoot.dev/lib/#/c/Emoji3D) | [React](react/Emoji3D.tsx) · [Vue](vue/Emoji3D.vue) · [Svelte](svelte/Emoji3D.svelte) · [Angular](angular/Emoji3D.ts) · [Astro](astro/Emoji3D.astro) · [HTML](html/Emoji3D.html) |
| Gradient cards | [Open](https://okkernoot.dev/lib/#/c/EmojiGradient) | [React](react/EmojiGradient.tsx) · [Vue](vue/EmojiGradient.vue) · [Svelte](svelte/EmojiGradient.svelte) · [Angular](angular/EmojiGradient.ts) · [Astro](astro/EmojiGradient.astro) · [HTML](html/EmojiGradient.html) |
| Product cards | [Open](https://okkernoot.dev/lib/#/c/EmojiProduct) | [React](react/EmojiProduct.tsx) · [Vue](vue/EmojiProduct.vue) · [Svelte](svelte/EmojiProduct.svelte) · [Angular](angular/EmojiProduct.ts) · [Astro](astro/EmojiProduct.astro) · [HTML](html/EmojiProduct.html) |
| Warning cards | [Open](https://okkernoot.dev/lib/#/c/EmojiWarning) | [React](react/EmojiWarning.tsx) · [Vue](vue/EmojiWarning.vue) · [Svelte](svelte/EmojiWarning.svelte) · [Angular](angular/EmojiWarning.ts) · [Astro](astro/EmojiWarning.astro) · [HTML](html/EmojiWarning.html) |
| Onboarding cards | [Open](https://okkernoot.dev/lib/#/c/EmojiOnboarding) | [React](react/EmojiOnboarding.tsx) · [Vue](vue/EmojiOnboarding.vue) · [Svelte](svelte/EmojiOnboarding.svelte) · [Angular](angular/EmojiOnboarding.ts) · [Astro](astro/EmojiOnboarding.astro) · [HTML](html/EmojiOnboarding.html) |
| Empty states | [Open](https://okkernoot.dev/lib/#/c/EmojiStates) | [React](react/EmojiStates.tsx) · [Vue](vue/EmojiStates.vue) · [Svelte](svelte/EmojiStates.svelte) · [Angular](angular/EmojiStates.ts) · [Astro](astro/EmojiStates.astro) · [HTML](html/EmojiStates.html) |
| Widget cards | [Open](https://okkernoot.dev/lib/#/c/EmojiWidgets) | [React](react/EmojiWidgets.tsx) · [Vue](vue/EmojiWidgets.vue) · [Svelte](svelte/EmojiWidgets.svelte) · [Angular](angular/EmojiWidgets.ts) · [Astro](astro/EmojiWidgets.astro) · [HTML](html/EmojiWidgets.html) |
| Emoji choices | [Open](https://okkernoot.dev/lib/#/c/EmojiChoices) | [React](react/EmojiChoices.tsx) · [Vue](vue/EmojiChoices.vue) · [Svelte](svelte/EmojiChoices.svelte) · [Angular](angular/EmojiChoices.ts) · [Astro](astro/EmojiChoices.astro) · [HTML](html/EmojiChoices.html) |

### Gradients

| Part | Try it | Code |
| --- | --- | --- |
| Glass marbles | [Open](https://okkernoot.dev/lib/#/c/GradientOrbs) | [React](react/GradientOrbs.tsx) · [Vue](vue/GradientOrbs.vue) · [Svelte](svelte/GradientOrbs.svelte) · [Angular](angular/GradientOrbs.ts) · [Astro](astro/GradientOrbs.astro) · [HTML](html/GradientOrbs.html) |

### Effects

| Part | Try it | Code |
| --- | --- | --- |
| Words with a photo | [Open](https://okkernoot.dev/lib/#/c/TextShimmer) | [React](react/TextShimmer.tsx) · [Vue](vue/TextShimmer.vue) · [Svelte](svelte/TextShimmer.svelte) · [Angular](angular/TextShimmer.ts) · [Astro](astro/TextShimmer.astro) · [HTML](html/TextShimmer.html) |
| Logo wheel | [Open](https://okkernoot.dev/lib/#/c/OrbitLogos) | [React](react/OrbitLogos.tsx) · [Vue](vue/OrbitLogos.vue) · [Svelte](svelte/OrbitLogos.svelte) · [Angular](angular/OrbitLogos.ts) · [Astro](astro/OrbitLogos.astro) · [HTML](html/OrbitLogos.html) |
| Terminal demo | [Open](https://okkernoot.dev/lib/#/c/TerminalDemo) | [React](react/TerminalDemo.tsx) · [Vue](vue/TerminalDemo.vue) · [Svelte](svelte/TerminalDemo.svelte) · [Angular](angular/TerminalDemo.ts) · [Astro](astro/TerminalDemo.astro) · [HTML](html/TerminalDemo.html) |
| Text effects | [Open](https://okkernoot.dev/lib/#/c/TextEffects) | [React](react/TextEffects.tsx) · [Vue](vue/TextEffects.vue) · [Svelte](svelte/TextEffects.svelte) · [Angular](angular/TextEffects.ts) · [Astro](astro/TextEffects.astro) · [HTML](html/TextEffects.html) |
| Transitions | [Open](https://okkernoot.dev/lib/#/c/Transitions) | [React](react/Transitions.tsx) · [Vue](vue/Transitions.vue) · [Svelte](svelte/Transitions.svelte) · [Angular](angular/Transitions.ts) · [Astro](astro/Transitions.astro) · [HTML](html/Transitions.html) |
| Animated number | [Open](https://okkernoot.dev/lib/#/c/AnimatedNumber) | [React](react/AnimatedNumber.tsx) · [Vue](vue/AnimatedNumber.vue) · [Svelte](svelte/AnimatedNumber.svelte) · [Angular](angular/AnimatedNumber.ts) · [Astro](astro/AnimatedNumber.astro) · [HTML](html/AnimatedNumber.html) |
| Logo letters | [Open](https://okkernoot.dev/lib/#/c/LogoLetters) | [React](react/LogoLetters.tsx) · [Vue](vue/LogoLetters.vue) · [Svelte](svelte/LogoLetters.svelte) · [Angular](angular/LogoLetters.ts) · [Astro](astro/LogoLetters.astro) · [HTML](html/LogoLetters.html) |
| Day and night switch | [Open](https://okkernoot.dev/lib/#/c/ThemeSwitch) | [React](react/ThemeSwitch.tsx) · [Vue](vue/ThemeSwitch.vue) · [Svelte](svelte/ThemeSwitch.svelte) · [Angular](angular/ThemeSwitch.ts) · [Astro](astro/ThemeSwitch.astro) · [HTML](html/ThemeSwitch.html) |

### Booking

| Part | Try it | Code |
| --- | --- | --- |
| Review score | [Open](https://okkernoot.dev/lib/#/c/ReviewScore) | [React](react/ReviewScore.tsx) · [Vue](vue/ReviewScore.vue) · [Svelte](svelte/ReviewScore.svelte) · [Angular](angular/ReviewScore.ts) · [Astro](astro/ReviewScore.astro) · [HTML](html/ReviewScore.html) |

### Headers

| Part | Try it | Code |
| --- | --- | --- |
| Product hero | [Open](https://okkernoot.dev/lib/#/c/SaasHero) | [React](react/SaasHero.tsx) · [Vue](vue/SaasHero.vue) · [Svelte](svelte/SaasHero.svelte) · [Angular](angular/SaasHero.ts) · [Astro](astro/SaasHero.astro) · [HTML](html/SaasHero.html) |
| Picture stack hero | [Open](https://okkernoot.dev/lib/#/c/StackPicker) | [React](react/StackPicker.tsx) · [Vue](vue/StackPicker.vue) · [Svelte](svelte/StackPicker.svelte) · [Angular](angular/StackPicker.ts) · [Astro](astro/StackPicker.astro) · [HTML](html/StackPicker.html) |
| Hero fan | [Open](https://okkernoot.dev/lib/#/c/HeroFan) | [React](react/HeroFan.tsx) · [Vue](vue/HeroFan.vue) · [Svelte](svelte/HeroFan.svelte) · [Angular](angular/HeroFan.ts) · [Astro](astro/HeroFan.astro) · [HTML](html/HeroFan.html) |

### Menus and footers

| Part | Try it | Code |
| --- | --- | --- |
| Navbars | [Open](https://okkernoot.dev/lib/#/c/Navbars) | [React](react/Navbars.tsx) · [Vue](vue/Navbars.vue) · [Svelte](svelte/Navbars.svelte) · [Angular](angular/Navbars.ts) · [Astro](astro/Navbars.astro) · [HTML](html/Navbars.html) |
| Announcement bar | [Open](https://okkernoot.dev/lib/#/c/AnnouncementBar) | [React](react/AnnouncementBar.tsx) · [Vue](vue/AnnouncementBar.vue) · [Svelte](svelte/AnnouncementBar.svelte) · [Angular](angular/AnnouncementBar.ts) · [Astro](astro/AnnouncementBar.astro) · [HTML](html/AnnouncementBar.html) |
| Site footer | [Open](https://okkernoot.dev/lib/#/c/SiteFooter) | [React](react/SiteFooter.tsx) · [Vue](vue/SiteFooter.vue) · [Svelte](svelte/SiteFooter.svelte) · [Angular](angular/SiteFooter.ts) · [Astro](astro/SiteFooter.astro) · [HTML](html/SiteFooter.html) |
| Directory footer | [Open](https://okkernoot.dev/lib/#/c/DirectoryFooter) | [React](react/DirectoryFooter.tsx) · [Vue](vue/DirectoryFooter.vue) · [Svelte](svelte/DirectoryFooter.svelte) · [Angular](angular/DirectoryFooter.ts) · [Astro](astro/DirectoryFooter.astro) · [HTML](html/DirectoryFooter.html) |

### Features

| Part | Try it | Code |
| --- | --- | --- |
| Bento | [Open](https://okkernoot.dev/lib/#/c/Bento) | [React](react/Bento.tsx) · [Vue](vue/Bento.vue) · [Svelte](svelte/Bento.svelte) · [Angular](angular/Bento.ts) · [Astro](astro/Bento.astro) · [HTML](html/Bento.html) |
| Comparison table | [Open](https://okkernoot.dev/lib/#/c/ComparisonTable) | [React](react/ComparisonTable.tsx) · [Vue](vue/ComparisonTable.vue) · [Svelte](svelte/ComparisonTable.svelte) · [Angular](angular/ComparisonTable.ts) · [Astro](astro/ComparisonTable.astro) · [HTML](html/ComparisonTable.html) |
| Step strip | [Open](https://okkernoot.dev/lib/#/c/StepStrip) | [React](react/StepStrip.tsx) · [Vue](vue/StepStrip.vue) · [Svelte](svelte/StepStrip.svelte) · [Angular](angular/StepStrip.ts) · [Astro](astro/StepStrip.astro) · [HTML](html/StepStrip.html) |

### Pricing

| Part | Try it | Code |
| --- | --- | --- |
| Pricing | [Open](https://okkernoot.dev/lib/#/c/Pricing) | [React](react/Pricing.tsx) · [Vue](vue/Pricing.vue) · [Svelte](svelte/Pricing.svelte) · [Angular](angular/Pricing.ts) · [Astro](astro/Pricing.astro) · [HTML](html/Pricing.html) |
| Pricing duo | [Open](https://okkernoot.dev/lib/#/c/PricingDuo) | [React](react/PricingDuo.tsx) · [Vue](vue/PricingDuo.vue) · [Svelte](svelte/PricingDuo.svelte) · [Angular](angular/PricingDuo.ts) · [Astro](astro/PricingDuo.astro) · [HTML](html/PricingDuo.html) |

### Social proof

| Part | Try it | Code |
| --- | --- | --- |
| Testimonials | [Open](https://okkernoot.dev/lib/#/c/Testimonials) | [React](react/Testimonials.tsx) · [Vue](vue/Testimonials.vue) · [Svelte](svelte/Testimonials.svelte) · [Angular](angular/Testimonials.ts) · [Astro](astro/Testimonials.astro) · [HTML](html/Testimonials.html) |
| Logo wall | [Open](https://okkernoot.dev/lib/#/c/LogoMarquee) | [React](react/LogoMarquee.tsx) · [Vue](vue/LogoMarquee.vue) · [Svelte](svelte/LogoMarquee.svelte) · [Angular](angular/LogoMarquee.ts) · [Astro](astro/LogoMarquee.astro) · [HTML](html/LogoMarquee.html) |
| Stat trio | [Open](https://okkernoot.dev/lib/#/c/StatTrio) | [React](react/StatTrio.tsx) · [Vue](vue/StatTrio.vue) · [Svelte](svelte/StatTrio.svelte) · [Angular](angular/StatTrio.ts) · [Astro](astro/StatTrio.astro) · [HTML](html/StatTrio.html) |
| Quote cards | [Open](https://okkernoot.dev/lib/#/c/QuoteCards) | [React](react/QuoteCards.tsx) · [Vue](vue/QuoteCards.vue) · [Svelte](svelte/QuoteCards.svelte) · [Angular](angular/QuoteCards.ts) · [Astro](astro/QuoteCards.astro) · [HTML](html/QuoteCards.html) |
| X post | [Open](https://okkernoot.dev/lib/#/c/XPost) | [React](react/XPost.tsx) · [Vue](vue/XPost.vue) · [Svelte](svelte/XPost.svelte) · [Angular](angular/XPost.ts) · [Astro](astro/XPost.astro) · [HTML](html/XPost.html) |

### Questions and contact

| Part | Try it | Code |
| --- | --- | --- |
| Questions | [Open](https://okkernoot.dev/lib/#/c/Faq) | [React](react/Faq.tsx) · [Vue](vue/Faq.vue) · [Svelte](svelte/Faq.svelte) · [Angular](angular/Faq.ts) · [Astro](astro/Faq.astro) · [HTML](html/Faq.html) |
| Contact section | [Open](https://okkernoot.dev/lib/#/c/ContactSection) | [React](react/ContactSection.tsx) · [Vue](vue/ContactSection.vue) · [Svelte](svelte/ContactSection.svelte) · [Angular](angular/ContactSection.ts) · [Astro](astro/ContactSection.astro) · [HTML](html/ContactSection.html) |
| Newsletter | [Open](https://okkernoot.dev/lib/#/c/Newsletter) | [React](react/Newsletter.tsx) · [Vue](vue/Newsletter.vue) · [Svelte](svelte/Newsletter.svelte) · [Angular](angular/Newsletter.ts) · [Astro](astro/Newsletter.astro) · [HTML](html/Newsletter.html) |
| Closing section | [Open](https://okkernoot.dev/lib/#/c/CtaSection) | [React](react/CtaSection.tsx) · [Vue](vue/CtaSection.vue) · [Svelte](svelte/CtaSection.svelte) · [Angular](angular/CtaSection.ts) · [Astro](astro/CtaSection.astro) · [HTML](html/CtaSection.html) |
| Cookie consent | [Open](https://okkernoot.dev/lib/#/c/CookieConsent) | [React](react/CookieConsent.tsx) · [Vue](vue/CookieConsent.vue) · [Svelte](svelte/CookieConsent.svelte) · [Angular](angular/CookieConsent.ts) · [Astro](astro/CookieConsent.astro) · [HTML](html/CookieConsent.html) |

### First steps

| Part | Try it | Code |
| --- | --- | --- |
| Onboarding checklist | [Open](https://okkernoot.dev/lib/#/c/OnboardingChecklist) | [React](react/OnboardingChecklist.tsx) · [Vue](vue/OnboardingChecklist.vue) · [Svelte](svelte/OnboardingChecklist.svelte) · [Angular](angular/OnboardingChecklist.ts) · [Astro](astro/OnboardingChecklist.astro) · [HTML](html/OnboardingChecklist.html) |

### Waitlist

| Part | Try it | Code |
| --- | --- | --- |
| Waitlist | [Open](https://okkernoot.dev/lib/#/c/Waitlist) | [React](react/Waitlist.tsx) · [Vue](vue/Waitlist.vue) · [Svelte](svelte/Waitlist.svelte) · [Angular](angular/Waitlist.ts) · [Astro](astro/Waitlist.astro) · [HTML](html/Waitlist.html) |

### Content

| Part | Try it | Code |
| --- | --- | --- |
| Changelog | [Open](https://okkernoot.dev/lib/#/c/Changelog) | [React](react/Changelog.tsx) · [Vue](vue/Changelog.vue) · [Svelte](svelte/Changelog.svelte) · [Angular](angular/Changelog.ts) · [Astro](astro/Changelog.astro) · [HTML](html/Changelog.html) |
| Social post | [Open](https://okkernoot.dev/lib/#/c/FeedPost) | [React](react/FeedPost.tsx) · [Vue](vue/FeedPost.vue) · [Svelte](svelte/FeedPost.svelte) · [Angular](angular/FeedPost.ts) · [Astro](astro/FeedPost.astro) · [HTML](html/FeedPost.html) |
| Terms | [Open](https://okkernoot.dev/lib/#/c/LegalPage) | [React](react/LegalPage.tsx) · [Vue](vue/LegalPage.vue) · [Svelte](svelte/LegalPage.svelte) · [Angular](angular/LegalPage.ts) · [Astro](astro/LegalPage.astro) · [HTML](html/LegalPage.html) |

### AI

| Part | Try it | Code |
| --- | --- | --- |
| AI search bar | [Open](https://okkernoot.dev/lib/#/c/AiInput) | [React](react/AiInput.tsx) · [Vue](vue/AiInput.vue) · [Svelte](svelte/AiInput.svelte) · [Angular](angular/AiInput.ts) · [Astro](astro/AiInput.astro) · [HTML](html/AiInput.html) |
| Chat bubbles | [Open](https://okkernoot.dev/lib/#/c/ChatBubbles) | [React](react/ChatBubbles.tsx) · [Vue](vue/ChatBubbles.vue) · [Svelte](svelte/ChatBubbles.svelte) · [Angular](angular/ChatBubbles.ts) · [Astro](astro/ChatBubbles.astro) · [HTML](html/ChatBubbles.html) |
| Answer sources | [Open](https://okkernoot.dev/lib/#/c/AnswerSources) | [React](react/AnswerSources.tsx) · [Vue](vue/AnswerSources.vue) · [Svelte](svelte/AnswerSources.svelte) · [Angular](angular/AnswerSources.ts) · [Astro](astro/AnswerSources.astro) · [HTML](html/AnswerSources.html) |
| Dictation button | [Open](https://okkernoot.dev/lib/#/c/DictationButton) | [React](react/DictationButton.tsx) · [Vue](vue/DictationButton.vue) · [Svelte](svelte/DictationButton.svelte) · [Angular](angular/DictationButton.ts) · [Astro](astro/DictationButton.astro) · [HTML](html/DictationButton.html) |
| Chat with a way back | [Open](https://okkernoot.dev/lib/#/c/ChatRewind) | [React](react/ChatRewind.tsx) · [Vue](vue/ChatRewind.vue) · [Svelte](svelte/ChatRewind.svelte) · [Angular](angular/ChatRewind.ts) · [Astro](astro/ChatRewind.astro) · [HTML](html/ChatRewind.html) |
| Answer that scrolls along | [Open](https://okkernoot.dev/lib/#/c/ChatStream) | [React](react/ChatStream.tsx) · [Vue](vue/ChatStream.vue) · [Svelte](svelte/ChatStream.svelte) · [Angular](angular/ChatStream.ts) · [Astro](astro/ChatStream.astro) · [HTML](html/ChatStream.html) |
| Attached files | [Open](https://okkernoot.dev/lib/#/c/Attachments) | [React](react/Attachments.tsx) · [Vue](vue/Attachments.vue) · [Svelte](svelte/Attachments.svelte) · [Angular](angular/Attachments.ts) · [Astro](astro/Attachments.astro) · [HTML](html/Attachments.html) |

### Agents

| Part | Try it | Code |
| --- | --- | --- |
| Agent menu | [Open](https://okkernoot.dev/lib/#/c/AgentMenu) | [React](react/AgentMenu.tsx) · [Vue](vue/AgentMenu.vue) · [Svelte](svelte/AgentMenu.svelte) · [Angular](angular/AgentMenu.ts) · [Astro](astro/AgentMenu.astro) · [HTML](html/AgentMenu.html) |

### Commerce

| Part | Try it | Code |
| --- | --- | --- |
| Product card | [Open](https://okkernoot.dev/lib/#/c/ProductCard) | [React](react/ProductCard.tsx) · [Vue](vue/ProductCard.vue) · [Svelte](svelte/ProductCard.svelte) · [Angular](angular/ProductCard.ts) · [Astro](astro/ProductCard.astro) · [HTML](html/ProductCard.html) |
| Cart drawer | [Open](https://okkernoot.dev/lib/#/c/CartDrawer) | [React](react/CartDrawer.tsx) · [Vue](vue/CartDrawer.vue) · [Svelte](svelte/CartDrawer.svelte) · [Angular](angular/CartDrawer.ts) · [Astro](astro/CartDrawer.astro) · [HTML](html/CartDrawer.html) |
| Search results | [Open](https://okkernoot.dev/lib/#/c/SearchResults) | [React](react/SearchResults.tsx) · [Vue](vue/SearchResults.vue) · [Svelte](svelte/SearchResults.svelte) · [Angular](angular/SearchResults.ts) · [Astro](astro/SearchResults.astro) · [HTML](html/SearchResults.html) |
| Thank you | [Open](https://okkernoot.dev/lib/#/c/ThankYou) | [React](react/ThankYou.tsx) · [Vue](vue/ThankYou.vue) · [Svelte](svelte/ThankYou.svelte) · [Angular](angular/ThankYou.ts) · [Astro](astro/ThankYou.astro) · [HTML](html/ThankYou.html) |
| Parcel card | [Open](https://okkernoot.dev/lib/#/c/ParcelCard) | [React](react/ParcelCard.tsx) · [Vue](vue/ParcelCard.vue) · [Svelte](svelte/ParcelCard.svelte) · [Angular](angular/ParcelCard.ts) · [Astro](astro/ParcelCard.astro) · [HTML](html/ParcelCard.html) |
| Shipping cost | [Open](https://okkernoot.dev/lib/#/c/ShippingCost) | [React](react/ShippingCost.tsx) · [Vue](vue/ShippingCost.vue) · [Svelte](svelte/ShippingCost.svelte) · [Angular](angular/ShippingCost.ts) · [Astro](astro/ShippingCost.astro) · [HTML](html/ShippingCost.html) |
| Return an order | [Open](https://okkernoot.dev/lib/#/c/ReturnOrder) | [React](react/ReturnOrder.tsx) · [Vue](vue/ReturnOrder.vue) · [Svelte](svelte/ReturnOrder.svelte) · [Angular](angular/ReturnOrder.ts) · [Astro](astro/ReturnOrder.astro) · [HTML](html/ReturnOrder.html) |

### Money

| Part | Try it | Code |
| --- | --- | --- |
| Invoice | [Open](https://okkernoot.dev/lib/#/c/Invoice) | [React](react/Invoice.tsx) · [Vue](vue/Invoice.vue) · [Svelte](svelte/Invoice.svelte) · [Angular](angular/Invoice.ts) · [Astro](astro/Invoice.astro) · [HTML](html/Invoice.html) |
| Spend alert | [Open](https://okkernoot.dev/lib/#/c/SpendAlert) | [React](react/SpendAlert.tsx) · [Vue](vue/SpendAlert.vue) · [Svelte](svelte/SpendAlert.svelte) · [Angular](angular/SpendAlert.ts) · [Astro](astro/SpendAlert.astro) · [HTML](html/SpendAlert.html) |
| Referral card | [Open](https://okkernoot.dev/lib/#/c/ReferralCard) | [React](react/ReferralCard.tsx) · [Vue](vue/ReferralCard.vue) · [Svelte](svelte/ReferralCard.svelte) · [Angular](angular/ReferralCard.ts) · [Astro](astro/ReferralCard.astro) · [HTML](html/ReferralCard.html) |

### Fintech

| Part | Try it | Code |
| --- | --- | --- |
| Six features in joined cells | [Open](https://okkernoot.dev/lib/#/c/CellFeatures) | [React](react/CellFeatures.tsx) · [Vue](vue/CellFeatures.vue) · [Svelte](svelte/CellFeatures.svelte) · [Angular](angular/CellFeatures.ts) · [Astro](astro/CellFeatures.astro) · [HTML](html/CellFeatures.html) |
| Four numbers with their days | [Open](https://okkernoot.dev/lib/#/c/StatCells) | [React](react/StatCells.tsx) · [Vue](vue/StatCells.vue) · [Svelte](svelte/StatCells.svelte) · [Angular](angular/StatCells.ts) · [Astro](astro/StatCells.astro) · [HTML](html/StatCells.html) |
| Square buttons | [Open](https://okkernoot.dev/lib/#/c/SharpButtons) | [React](react/SharpButtons.tsx) · [Vue](vue/SharpButtons.vue) · [Svelte](svelte/SharpButtons.svelte) · [Angular](angular/SharpButtons.ts) · [Astro](astro/SharpButtons.astro) · [HTML](html/SharpButtons.html) |

### Line art

| Part | Try it | Code |
| --- | --- | --- |
| Six reasons with a drawing | [Open](https://okkernoot.dev/lib/#/c/LineSigns) | [React](react/LineSigns.tsx) · [Vue](vue/LineSigns.vue) · [Svelte](svelte/LineSigns.svelte) · [Angular](angular/LineSigns.ts) · [Astro](astro/LineSigns.astro) · [HTML](html/LineSigns.html) |
| Three stories, one wide | [Open](https://okkernoot.dev/lib/#/c/StoryCards) | [React](react/StoryCards.tsx) · [Vue](vue/StoryCards.vue) · [Svelte](svelte/StoryCards.svelte) · [Angular](angular/StoryCards.ts) · [Astro](astro/StoryCards.astro) · [HTML](html/StoryCards.html) |
| Questions on a plane | [Open](https://okkernoot.dev/lib/#/c/PlaneFaq) | [React](react/PlaneFaq.tsx) · [Vue](vue/PlaneFaq.vue) · [Svelte](svelte/PlaneFaq.svelte) · [Angular](angular/PlaneFaq.ts) · [Astro](astro/PlaneFaq.astro) · [HTML](html/PlaneFaq.html) |
| Button that floats along | [Open](https://okkernoot.dev/lib/#/c/FloatingCall) | [React](react/FloatingCall.tsx) · [Vue](vue/FloatingCall.vue) · [Svelte](svelte/FloatingCall.svelte) · [Angular](angular/FloatingCall.ts) · [Astro](astro/FloatingCall.astro) · [HTML](html/FloatingCall.html) |

### Settings

| Part | Try it | Code |
| --- | --- | --- |
| Settings layout | [Open](https://okkernoot.dev/lib/#/c/SettingsLayout) | [React](react/SettingsLayout.tsx) · [Vue](vue/SettingsLayout.vue) · [Svelte](svelte/SettingsLayout.svelte) · [Angular](angular/SettingsLayout.ts) · [Astro](astro/SettingsLayout.astro) · [HTML](html/SettingsLayout.html) |
| Notification settings | [Open](https://okkernoot.dev/lib/#/c/NotificationPrefs) | [React](react/NotificationPrefs.tsx) · [Vue](vue/NotificationPrefs.vue) · [Svelte](svelte/NotificationPrefs.svelte) · [Angular](angular/NotificationPrefs.ts) · [Astro](astro/NotificationPrefs.astro) · [HTML](html/NotificationPrefs.html) |
| Two step sign in | [Open](https://okkernoot.dev/lib/#/c/TwoFactor) | [React](react/TwoFactor.tsx) · [Vue](vue/TwoFactor.vue) · [Svelte](svelte/TwoFactor.svelte) · [Angular](angular/TwoFactor.ts) · [Astro](astro/TwoFactor.astro) · [HTML](html/TwoFactor.html) |
| Sessions | [Open](https://okkernoot.dev/lib/#/c/Sessions) | [React](react/Sessions.tsx) · [Vue](vue/Sessions.vue) · [Svelte](svelte/Sessions.svelte) · [Angular](angular/Sessions.ts) · [Astro](astro/Sessions.astro) · [HTML](html/Sessions.html) |

### Planning

| Part | Try it | Code |
| --- | --- | --- |
| Availability | [Open](https://okkernoot.dev/lib/#/c/Availability) | [React](react/Availability.tsx) · [Vue](vue/Availability.vue) · [Svelte](svelte/Availability.svelte) · [Angular](angular/Availability.ts) · [Astro](astro/Availability.astro) · [HTML](html/Availability.html) |

### Work

| Part | Try it | Code |
| --- | --- | --- |
| Activity feed | [Open](https://okkernoot.dev/lib/#/c/ActivityFeed) | [React](react/ActivityFeed.tsx) · [Vue](vue/ActivityFeed.vue) · [Svelte](svelte/ActivityFeed.svelte) · [Angular](angular/ActivityFeed.ts) · [Astro](astro/ActivityFeed.astro) · [HTML](html/ActivityFeed.html) |
| Deploy list | [Open](https://okkernoot.dev/lib/#/c/DeployList) | [React](react/DeployList.tsx) · [Vue](vue/DeployList.vue) · [Svelte](svelte/DeployList.svelte) · [Angular](angular/DeployList.ts) · [Astro](astro/DeployList.astro) · [HTML](html/DeployList.html) |
| Kanban | [Open](https://okkernoot.dev/lib/#/c/Kanban) | [React](react/Kanban.tsx) · [Vue](vue/Kanban.vue) · [Svelte](svelte/Kanban.svelte) · [Angular](angular/Kanban.ts) · [Astro](astro/Kanban.astro) · [HTML](html/Kanban.html) |
| Leaderboard | [Open](https://okkernoot.dev/lib/#/c/Leaderboard) | [React](react/Leaderboard.tsx) · [Vue](vue/Leaderboard.vue) · [Svelte](svelte/Leaderboard.svelte) · [Angular](angular/Leaderboard.ts) · [Astro](astro/Leaderboard.astro) · [HTML](html/Leaderboard.html) |
| Error with its trace | [Open](https://okkernoot.dev/lib/#/c/StackTrace) | [React](react/StackTrace.tsx) · [Vue](vue/StackTrace.vue) · [Svelte](svelte/StackTrace.svelte) · [Angular](angular/StackTrace.ts) · [Astro](astro/StackTrace.astro) · [HTML](html/StackTrace.html) |

### Portfolio

| Part | Try it | Code |
| --- | --- | --- |
| Project grid | [Open](https://okkernoot.dev/lib/#/c/ProjectGrid) | [React](react/ProjectGrid.tsx) · [Vue](vue/ProjectGrid.vue) · [Svelte](svelte/ProjectGrid.svelte) · [Angular](angular/ProjectGrid.ts) · [Astro](astro/ProjectGrid.astro) · [HTML](html/ProjectGrid.html) |

### Diagrams

| Part | Try it | Code |
| --- | --- | --- |
| Branch graph | [Open](https://okkernoot.dev/lib/#/c/BranchGraph) | [React](react/BranchGraph.tsx) · [Vue](vue/BranchGraph.vue) · [Svelte](svelte/BranchGraph.svelte) · [Angular](angular/BranchGraph.ts) · [Astro](astro/BranchGraph.astro) · [HTML](html/BranchGraph.html) |
| Site tree | [Open](https://okkernoot.dev/lib/#/c/SiteTree) | [React](react/SiteTree.tsx) · [Vue](vue/SiteTree.vue) · [Svelte](svelte/SiteTree.svelte) · [Angular](angular/SiteTree.ts) · [Astro](astro/SiteTree.astro) · [HTML](html/SiteTree.html) |

### Dashboards

| Part | Try it | Code |
| --- | --- | --- |
| Metric tree | [Open](https://okkernoot.dev/lib/#/c/MetricTree) | [React](react/MetricTree.tsx) · [Vue](vue/MetricTree.vue) · [Svelte](svelte/MetricTree.svelte) · [Angular](angular/MetricTree.ts) · [Astro](astro/MetricTree.astro) · [HTML](html/MetricTree.html) |

### CRM and work

| Part | Try it | Code |
| --- | --- | --- |
| Settings page | [Open](https://okkernoot.dev/lib/#/c/PageSettings) | [React](react/PageSettings.tsx) · [Vue](vue/PageSettings.vue) · [Svelte](svelte/PageSettings.svelte) · [Angular](angular/PageSettings.ts) · [Astro](astro/PageSettings.astro) · [HTML](html/PageSettings.html) |

### Calendars

| Part | Try it | Code |
| --- | --- | --- |
| Calendar | [Open](https://okkernoot.dev/lib/#/c/Calendar) | [React](react/Calendar.tsx) · [Vue](vue/Calendar.vue) · [Svelte](svelte/Calendar.svelte) · [Angular](angular/Calendar.ts) · [Astro](astro/Calendar.astro) · [HTML](html/Calendar.html) |
| Mini agenda | [Open](https://okkernoot.dev/lib/#/c/MiniAgenda) | [React](react/MiniAgenda.tsx) · [Vue](vue/MiniAgenda.vue) · [Svelte](svelte/MiniAgenda.svelte) · [Angular](angular/MiniAgenda.ts) · [Astro](astro/MiniAgenda.astro) · [HTML](html/MiniAgenda.html) |

### Landing pages

| Part | Try it | Code |
| --- | --- | --- |
| Portfolio | [Open](https://okkernoot.dev/lib/#/c/PortfolioHero) | [React](react/PortfolioHero.tsx) · [Vue](vue/PortfolioHero.vue) · [Svelte](svelte/PortfolioHero.svelte) · [Angular](angular/PortfolioHero.ts) · [Astro](astro/PortfolioHero.astro) · [HTML](html/PortfolioHero.html) |

### Sign in and start

| Part | Try it | Code |
| --- | --- | --- |
| Sign in page | [Open](https://okkernoot.dev/lib/#/c/PageLogin) | [React](react/PageLogin.tsx) · [Vue](vue/PageLogin.vue) · [Svelte](svelte/PageLogin.svelte) · [Angular](angular/PageLogin.ts) · [Astro](astro/PageLogin.astro) · [HTML](html/PageLogin.html) |
| Sign in split | [Open](https://okkernoot.dev/lib/#/c/SignInSplit) | [React](react/SignInSplit.tsx) · [Vue](vue/SignInSplit.vue) · [Svelte](svelte/SignInSplit.svelte) · [Angular](angular/SignInSplit.ts) · [Astro](astro/SignInSplit.astro) · [HTML](html/SignInSplit.html) |
| Magic link | [Open](https://okkernoot.dev/lib/#/c/MagicLink) | [React](react/MagicLink.tsx) · [Vue](vue/MagicLink.vue) · [Svelte](svelte/MagicLink.svelte) · [Angular](angular/MagicLink.ts) · [Astro](astro/MagicLink.astro) · [HTML](html/MagicLink.html) |
| Page not found | [Open](https://okkernoot.dev/lib/#/c/NotFound) | [React](react/NotFound.tsx) · [Vue](vue/NotFound.vue) · [Svelte](svelte/NotFound.svelte) · [Angular](angular/NotFound.ts) · [Astro](astro/NotFound.astro) · [HTML](html/NotFound.html) |
| Password reset | [Open](https://okkernoot.dev/lib/#/c/PasswordReset) | [React](react/PasswordReset.tsx) · [Vue](vue/PasswordReset.vue) · [Svelte](svelte/PasswordReset.svelte) · [Angular](angular/PasswordReset.ts) · [Astro](astro/PasswordReset.astro) · [HTML](html/PasswordReset.html) |
| Confirm your email | [Open](https://okkernoot.dev/lib/#/c/VerifyEmail) | [React](react/VerifyEmail.tsx) · [Vue](vue/VerifyEmail.vue) · [Svelte](svelte/VerifyEmail.svelte) · [Angular](angular/VerifyEmail.ts) · [Astro](astro/VerifyEmail.astro) · [HTML](html/VerifyEmail.html) |

### Mobile

| Part | Try it | Code |
| --- | --- | --- |
| Amount keypad | [Open](https://okkernoot.dev/lib/#/c/AmountKeypad) | [React](react/AmountKeypad.tsx) · [Vue](vue/AmountKeypad.vue) · [Svelte](svelte/AmountKeypad.svelte) · [Angular](angular/AmountKeypad.ts) · [Astro](astro/AmountKeypad.astro) · [HTML](html/AmountKeypad.html) |
| Payment done | [Open](https://okkernoot.dev/lib/#/c/PaymentDone) | [React](react/PaymentDone.tsx) · [Vue](vue/PaymentDone.vue) · [Svelte](svelte/PaymentDone.svelte) · [Angular](angular/PaymentDone.ts) · [Astro](astro/PaymentDone.astro) · [HTML](html/PaymentDone.html) |

## License

Free to use and change, in as many projects as you want, also for clients and also when you earn money with them. You may not sell the parts or offer them as a library, template or kit of your own. The full text is in [LICENSE.md](LICENSE.md). That one limit means this is not open source in the strict sense, and we would rather say so here.

Found something that is broken? Open an issue with the name of the part. This repository is filled by a script from our library, so a pull request on a part cannot be merged, but we do read them.
