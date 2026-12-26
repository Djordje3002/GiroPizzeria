<p align="center"><a href="https://djordje3002.github.io/GiroPizzeria/"><img src="slice.svg" width="66" alt="Giro pizza slice"></a></p>

<h1 align="center">Giro Pizzeria</h1>

<p align="center">Drag a pizza into the centre and watch the lettering, colours and ingredients change with the recipe.</p>

<p align="center"><a href="https://djordje3002.github.io/GiroPizzeria/"><strong>Spin the menu ↗</strong></a> &nbsp; · &nbsp; JavaScript · SVG · Touch gestures</p>

<a href="https://djordje3002.github.io/GiroPizzeria/"><img src="forno.webp" width="100%" alt="A margherita baking beside the flames in Giro’s brick oven"></a>

<a href="#motion-design">Motion design</a> &nbsp; · &nbsp; <a href="#run-locally">Run locally</a>

## Try a slow drag and a quick flick

Start on [Diavola](https://djordje3002.github.io/GiroPizzeria/#diavola). Drag slowly to see each pizza change size as it follows an ellipse, then flick and release. The speed of your gesture helps decide which recipe lands in front.

Giro is a fictional pizzeria in Naples. The name means “turn” in Italian.

This is a front-end portfolio project. The menu, prices, opening hours and location are illustrative. The bag and reservation preview run locally and never send an order, collect payment or reserve a real table.

## Take a spin

| [Diavola](https://djordje3002.github.io/GiroPizzeria/#diavola) | [Orto](https://djordje3002.github.io/GiroPizzeria/#orto) | [Sole](https://djordje3002.github.io/GiroPizzeria/#sole) |
| :---: | :---: | :---: |
| <img src="diavola.webp" alt="Diavola with spicy salami and fresh chilli" width="230"> | <img src="orto.webp" alt="Orto with courgette, rocket and ricotta" width="230"> | <img src="sole.webp" alt="Sole with golden tomatoes and roasted peppers" width="230"> |
| Spicy salami & chilli | Basil pesto & courgette | Yellow tomato & peppers |
| **[Tartufo](https://djordje3002.github.io/GiroPizzeria/#tartufo)** | **[Pistacchio](https://djordje3002.github.io/GiroPizzeria/#pistacchio)** | **[Margherita](https://djordje3002.github.io/GiroPizzeria/#margherita)** |
| <img src="tartufo.webp" alt="Tartufo with mushrooms and truffle" width="230"> | <img src="pistacchio.webp" alt="Pistacchio with mortadella, burrata and pistachios" width="230"> | <img src="margherita.webp" alt="Margherita with basil, tomato and mozzarella" width="230"> |
| Porcini & black truffle | Mortadella & burrata | San Marzano & basil |

## Motion design

- **Pizza carousel** — Each dish travels around an ellipse. Its angle determines its horizontal position, vertical offset, size and stacking order. A continuous position lets the last pizza slide directly into the first.
- **Gesture handling** — Horizontal drags move the ring directly. Release velocity helps decide where it settles. Vertical gestures keep scrolling the page.
- **Changing scenery** — Each recipe has a palette and a set of cutout ingredients. Custom SVG letters rise in sequence, the background fades and the toppings fan out from the middle.
- **Scrolling menu** — Six full-width sections alternate sides. Each pizza turns as it crosses the viewport while its background lettering travels at a different speed.
- **The table** — After the oven scene, all six pizzas circle a table. Choose a dish to return to that recipe.

### Controls

| Action | Input |
| --- | --- |
| Change pizza | Drag, swipe, use the left and right arrow keys or select a side dish |
| Pick a specific recipe | Use the six indicators or the menu index |
| Stop or resume automatic rotation | Use the control beside the arrows |
| Try the order flow | Add a pizza to the bag, adjust quantities and complete the demo |
| Preview a reservation | Choose a party size and an available day and time |
| Close a dialog | Press Escape or use the close button |

Manual selection stops autoplay. Reduced motion preferences turn off autoplay, ingredient travel, continuous rotation and scroll parallax by default.

## Run locally

Open `index.html` directly in a modern browser, or serve a clone over HTTP.

```sh
git clone https://github.com/Djordje3002/GiroPizzeria.git
cd GiroPizzeria
python3 -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000/). The site uses plain HTML, CSS and JavaScript, with no build step or runtime dependencies.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page structure, inline icons, navigation, story and dialog shell |
| [style.css](style.css) | Responsive composition, plate lighting, typography and motion preferences |
| [giro.js](giro.js) | Recipe data, SVG lettering, ring animation, scroll effects and demo interactions |
| [giro.svg](giro.svg) · [slice.svg](slice.svg) · [grain.svg](grain.svg) | Wordmark, favicon and background texture |
| WebP images | Six pizzas, nine ingredients and the oven scene |
| [manrope.woff2](manrope.woff2) | Locally hosted Manrope, distributed with its [SIL Open Font License](Manrope-LICENSE.txt) |

### Customization

Edit the `menu` array at the top of `giro.js` to change ingredients, prices, colors or art. Each recipe uses a lowercase filename that matches its name. The hero, menu, table and bag all use this data. New names need matching glyphs in the `type` map. The current ring geometry and spacing are designed for six recipes.

The restaurant story, address and hours live in `index.html`. If you change the hours, update the reservation preview in `giro.js` too. Real orders and reservations would need server-side validation, availability and a fulfillment service.

### Deployment

GitHub Pages serves the root directory of the `main` branch. All runtime assets use relative paths. For a fork, update the social preview image and demo links to your Pages URL.

---

Built by [Djordje3002](https://github.com/Djordje3002). The food and oven imagery was generated for this project and optimized as WebP. The wordmark, slice icon and display letters are original SVG artwork.

[Spin the menu ↗](https://djordje3002.github.io/GiroPizzeria/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
