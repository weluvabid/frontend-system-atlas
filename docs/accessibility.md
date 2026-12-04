# Accessibility

The interface supports keyboard and pointer interaction. Controls use semantic elements, accessible names and visible focus styles. State is not communicated by colour alone.

## Keyboard shortcuts

| Shortcut         | Action                                                             |
| ---------------- | ------------------------------------------------------------------ |
| `⌘ K` / `Ctrl K` | Open search.                                                       |
| `[` / `]`        | Open the previous / next article.                                  |
| `G`, then digits | Start numbered-card navigation.                                    |
| `Enter`          | Open the selected card.                                            |
| `Backspace`      | Remove the last digit.                                             |
| `M`              | Toggle article completion.                                         |
| `P`              | Open the progress menu.                                            |
| `?`              | Open help.                                                         |
| `Esc`            | Cancel numbered-card navigation or dismiss the active dialog/menu. |

Shortcuts are inactive while typing in editable controls. Numbered-card navigation expires after two seconds of inactivity and reports invalid card numbers.

## Interaction requirements

- Keep focus visible and preserve a logical focus order.
- Give icon-only controls accessible names; hide decorative icons from assistive technology.
- Use landmarks, headings and labelled navigation to communicate page structure.
- Announce changing status where a screen-reader user needs the update.
- Keep dialogs within the viewport and manage focus while they are open.
- Respect `prefers-reduced-motion` for non-essential animation.

Check keyboard navigation, focus, dialog behaviour and reduced motion when changing interactive components.
