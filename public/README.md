# Public Assets

Place static files here. They are served from the root `/` URL by Next.js.

## Images used in the site

| File              | Used in     | Notes                                    |
| ----------------- | ----------- | ---------------------------------------- |
| `DC-Monogram.png` | HeroSection | D&C monogram logo — drop your image here |
| `images/`         | General     | Place any other wedding photos here      |

## Usage in code

```jsx
// Root public folder — reference from "/"
<Image src="/DC-Monogram.png" />

// Images subfolder
<Image src="/images/couple.jpg" />
```

## Recommended sizes

| File                 | Recommended size                         |
| -------------------- | ---------------------------------------- |
| `DC-Monogram.png`    | 200×200 px, transparent background (PNG) |
| Hero / banner photos | 1920×1080 px min                         |
| Gallery photos       | 1200×900 px min                          |
