# Visual Design

## Reference documentation

/ESCAPE-v2-design_reference/UXDesign.pdf

### Vibe

- Minimalist
- Calm
- Very modern. Don't shy away from design elements that have become popular in the AI era of 2026

### Colors

For now, the design is grayscale only (white, black and grays) so the focus stays on information, not visual style. Color will be revisited later.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| bg | #FFFFFF | #111111 | Page background |
| panel | #FFFFFF | #181818 | Cards, inboxes, menu, pop-ups |
| soft | #F2F2F2 | #232323 | Light fills: count tags, "Needs work" tag, expanded to-do |
| ink | #111111 | #F2F2F2 | Main text, icons, filled buttons, rating bars |
| mute | #5E5E5E | #A8A8A8 | Secondary text |
| line | #DDDDDD | #333333 | Dividers, empty rating bars |
| edge | #CFCFCF | #3A3A3A | Card and panel borders |

- Shapes: square corners on all cards, buttons and tags. Only checkboxes, radio buttons and the round menu and close buttons are circles.
- No shadows, gradients or blur.
- Status is shown by fill, not color, with the strongest fill for the best status:
	- On track (4-5): solid black tag
	- Needs work (2-3): light gray tag
	- Behind (1): outlined tag
	- Not started (0): dashed outline tag
- Dark mode follows the device setting, using the dark values above.

### Frameworks to use

Use Apple Liquid Glass elements to make the design feel less aggressive or stark.

# UX & Interaction Specs

## Title component

Left to right: logo, quick links, menu

## Menu

#### Linked items

1. Home
2. My info
3. To-dos
4. Every category
5. Settings

#### Functionality

- Hamburger menu button
- Click hamburger menu and the menu expands. Strip of icons across the top of the screen, arranged horizontally.
- Menu can scroll side to side if icons surpass available width of screen.

## Home page content

- "Make money" module
- "Spend money" module
- "Protect money" module
- "To-do's" module

## Make money, Spend money, and Protect money modules

- Each module contains 3 statements that explain how the user's finances are doing with status icons.
- Each statement can be expanded to show more detail.

<!-- Save for later -->

```
### My info

Global actions / settings and modules of specific data.

Modules local actions
* Delete individual data point
* Delete all data from module
* Download data
Global Actions
*  Log out
* change e-mail
* Delete my account

```
