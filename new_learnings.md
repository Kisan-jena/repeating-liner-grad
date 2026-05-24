# Repeating Linear Gradient

## Definition
`repeating-linear-gradient()` — Creates a repeating gradient pattern that tiles infinitely.

**Syntax:**
```
repeating-linear-gradient(direction, color-stop1, color-stop2, ...)
```

---

## Example: Diagonal Stripe Pattern

### Tailwind CSS Implementation
```jsx
className="h-14 w-full bg-[repeating-linear-gradient(315deg,var(--pattern)_0,var(--pattern)_1px,transparent_1px,transparent_50%)] bg-size-[10px_10px]"
```
bg-size-[10px_10px] when we want diagonals lines 
### Pure CSS Equivalent
```css
background-image: repeating-linear-gradient(
  315deg,
  var(--pattern) 0,        /* color starts at 0 */
  var(--pattern) 1px,      /* solid color until 1px */
  transparent 1px,         /* instantly goes transparent at 1px */
  transparent 50%          /* stays transparent until 50% — then repeats */
);
background-size: 10px 10px;
```

---

## How It Works: Visual Breakdown

Each 10×10px tile contains a diagonal line. When tiles repeat side by side and vertically, the diagonals align perfectly to create one continuous pattern.

```
┌──────────┐ ┌──────────┐ ┌──────────┐
│╲         │ │╲         │ │╲         │
│  ╲       │ │  ╲       │ │  ╲       │
│    ╲     │ │    ╲     │ │    ╲     │
│      ╲   │ │      ╲   │ │      ╲   │
│        ╲ │ │        ╲ │ │        ╲ │
└──────────┘ └──────────┘ └──────────┘
┌──────────┐ ┌──────────┐ ┌──────────┐
│╲         │ │╲         │ │╲         │
│  ╲       │ │  ╲       │ │  ╲       │
└──────────┘ └──────────┘ └──────────┘
```

**Key Insight:** The diagonal within each 10×10px tile repeats perfectly across the X and Y axes, creating seamless alignment and the illusion of continuous lines.

---

## References & Visual Demonstrations

- **Visual Examples:** https://claude.ai/share/9a59b5a4-0be2-451a-9bea-175dcac1d32c
- **Mathematical Breakdown:** https://claude.ai/chat/6b966fb3-e0aa-49a2-bdd7-786226f334f3
