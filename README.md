# BoloBite — order food by voice

BoloBite is a voice-only food delivery prototype for India. You tap one big mic button and say your order in your own language, for example *"Madhapur nundi rendu chicken biryani, oka butter naan pampu"*. BoloBite builds the order on screen as you speak and fills in sensible choices you can tap to change. It places the order when you say *"Place order"*.

Built for the **Scaler × Wispr Flow Hackathon** by **Sai Rohit Villuri**, UI/UX Designer.

## Run it with one command

```bash
docker compose up --build
```

Then open **http://localhost:8080**.

Without Docker Compose: `docker build -t bolobite . && docker run -p 8080:8080 bolobite`

## How to test it

- **Real voice:** tap the mic in Chrome or Edge on `localhost` or an `https` link, allow the microphone, and say an order.
- **No mic needed:** open **Demo voice presets** at the bottom and try each one:

| Preset | What it shows |
|---|---|
| Hinglish order | Code-mixed Hindi + English order matched to a nearby South Indian restaurant |
| Tenglish order | Telugu + English order with a spoken follow-up (regular or family pack) |
| Kanglish order | Kannada + English order (ondu masala dosa mattu eradu filter coffee) from the nearby tiffins restaurant |
| Noisy background | Low-confidence speech: the mic turns amber and asks you to repeat |
| Branch clarification | Two branches nearby: BoloBite asks which one before adding anything |
| Voice cart edit | "Make it two filter coffee instead" updates the order |
| Say "Place order" | Confirms with Cash on Delivery and reads out live tracking |

## Say anything, not just the presets

The app understands free-form orders across six demo restaurants. Try these with the mic or by typing them into the presets' flow:

- *"Order a burger from Burgers"*, then *"make it two"*, *"add french fries"*, *"remove the fries"*, *"one more"*, *"place order"*
- *"I want a margherita pizza and garlic bread"*, then *"make it three pizzas"*
- *"Chilli chicken from Chinese"* · *"Do samose aur ek chai"* · *"Order something from Pizzas"*

It also understands Hindi, Telugu and Kannada script, near-miss spellings (biriyani, dhosa, masala dose) and number words in English, Hindi, Telugu and Kannada.

**Restaurants (demo data):** Biryani, Tiffins, Burgers, Pizzas, Chinese and Chai & Snacks. On Home, swipe the restaurant cards to see each one's dishes and prices, and tap **Order from here** to order by voice or by tapping **Add**.


**Look and feel:** each restaurant has its own food-themed card with illustrated dishes. The layout adapts to phones (swipe carousel), phones held sideways, tablets and desktops (card grid). All text meets WCAG AA contrast.

**Confirming an order:** BoloBite has no voice feedback: it doesn't speak, and the order card on screen shows what it understood. The bar under the mic shows only what you said, plus a short note if something went wrong. When you name a dish, it adds it straight away and fills in sensible choices: the nearest branch, regular size, and the most popular burger or pizza if you didn't say which. Each choice appears as a chip you can tap or say to change. Say **"place order"** (or "order kar do", "order pettu"), or tap **Place order**, and a thank-you screen appears with an animated delivery scooter and live progress.

**Talk like a person.** These all work:

- **Smart defaults you can change:** "I want a burger" adds a Classic Burger with Cheese and Chicken chips. Saying "cheese" switches it. "Two chicken biryani" picks the nearest branch and regular size, and "family pack" or "Kondapur" changes them.
- **Edits:** "make the burgers three", "remove one samosa", "I don't want the pasta", "fries hatao", "a shake instead of the fries", "change the burger to a chicken burger".
- **Finishing:** "that's it", "bas itna hi", "chalu".
- **One restaurant per order:** if you add a dish from another restaurant, BoloBite asks before starting a new order.


**Voice-first ordering.** You order by voice. Taps are only for browsing restaurants, adding from the menu, changing a choice and placing the order. BoloBite uses your browser's built-in speech recognition:

- **Languages:** English, Hinglish, Tenglish and Kanglish, plus Hindi, Telugu, Tamil, Kannada, Bengali, Marathi and Gujarati in their own scripts. Pick the language at the top. Speech in Indian scripts is converted to English letters and matched to the menu by sound.
- **Where voice works:** Chrome on Android and desktop, Safari on iPhone and Mac, and Edge.
- **First time:** allow the microphone when the browser asks.
- **On iPhone:** Dictation must be on (Settings › General › Keyboard).
- **Firefox and in-app browsers** (Instagram, LinkedIn) have no voice support, so open the link in Chrome or Safari.

## What it does

1. **Listen:** one large mic button, a live waveform and a live transcript.
2. **Understand:** matches restaurants and dishes, including spellings like biryani/biriyani, dosa/dosai and paneer/panir, and number words in English, Hindi, Telugu and Kannada.
3. **Read back:** says the restaurant, items, total and delivery time, and shows a large order card.
4. **Ask, never guess:** asks about portion sizes and branches instead of guessing.
5. **Confirm and track:** "Place order" confirms, then each update is spoken aloud.

## Accessibility

- Text and controls meet WCAG 2.2 AA contrast (dark text 17.9:1, white on the mic button 4.6:1).
- 18px body text, 48px touch targets, visible focus rings and support for reduced motion.

## Tech

Plain HTML, CSS and JavaScript with no build step. It uses the browser's Web Speech API (`SpeechRecognition` for listening, `speechSynthesis` for speaking) and is served by nginx in Docker.

## Notes

This is a prototype. The restaurants, menus and prices are made-up demo data, and no real orders or payments are made. Speech recognition in the browser depends on the browser: Chrome, Edge and Safari support it, while Firefox and in-app browsers don't. The demo presets work everywhere.

**Names:** all restaurant names are plain food words (Biryani, Tiffins, Burgers, Pizzas, Chinese, Chai & Snacks) used as demo data. None of them is a real business or brand.
Food names are generic dish names; the logo, food illustrations and all code are original to this project, with no third-party images, fonts or libraries.
