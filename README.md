# Etch-a-Sketch

A browser-based **Etch-a-Sketch** pad built for [The Odin Project](https://www.theodinproject.com/) Foundations curriculum using vanilla JavaScript and CSS Flexbox.

**[Play the Live Demo →](https://yash259-code.github.io/odin-Etch-a-Sketch/)**

---

## Features

- **Dynamic Flexbox Grid:** Generates a 16×16 square grid on load using nested Flexbox rows and boxes (`flex: 1`) inside a responsive `aspect-ratio: 1 / 1` container—no CSS Grid used.
- **Random RGB Drawing:** Hovering over squares triggers `mouseenter` listeners that paint each cell a randomized `rgb(r, g, b)` color.
- **Custom Grid Resizing:** Click **Create new Grid** to prompt for any whole number from `1` to `100`, validate the input, clear the old DOM nodes with `replaceChildren()`, and render a fresh grid in the same space.
