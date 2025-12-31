# Customization Guide

Quick reference for customizing your Sakshi.exe website.

## Adding Your Own Images

### 1. Sakshi's Photo (Chess Troll Section)

**Location:** `src/components/ChessTroll.jsx` around line 85-92

**Steps:**
1. Add your image to `src/assets/` (e.g., `sakshi.jpg`)
2. Import at top of file:
   ```javascript
   import sakshiImage from '../assets/sakshi.jpg';
   ```
3. Replace the placeholder div (lines 85-92) with:
   ```jsx
   <img
     src={sakshiImage}
     alt="Sakshi"
     className="w-48 h-48 mx-auto rounded-full object-cover border-4 border-purple-500 mb-4"
   />
   ```

### 2. Chessboard Image

**Location:** `src/components/ChessTroll.jsx` around line 113-140

**Steps:**
1. Add chessboard image to `public/` (e.g., `chessboard.png`)
2. Replace the generated chessboard div with:
   ```jsx
   <img
     src="/chessboard.png"
     alt="Chessboard"
     className="w-full rounded-lg cursor-pointer hover:scale-105 transition-transform"
   />
   ```

### 3. Flappy Bird - Bird Image

**Location:** `src/components/FlappyBird.jsx` around line 139-153

**Steps:**
1. Add bird image to `public/` (e.g., `bird.png`)
2. Replace the bird div with:
   ```jsx
   <img
     src="/bird.png"
     alt="Bird"
     className="absolute w-10 h-10"
     style={{
       left: '100px',
       top: `${birdY}px`,
       transform: `rotate(${Math.min(birdVelocity * 3, 45)}deg)`
     }}
   />
   ```

### 4. Flappy Bird - Pipe Images

**Location:** `src/components/FlappyBird.jsx` around line 156-186

Replace the green div pipes with pipe images similar to the bird replacement above.

### 5. Troll Video/GIF (Game Over)

**Location:** `src/components/FlappyBird.jsx` around line 224-232

**Steps:**
1. Add your video/GIF to `public/` (e.g., `troll.gif` or `troll.mp4`)
2. For GIF:
   ```jsx
   <img src="/troll.gif" alt="Skill Issue" className="w-full rounded" />
   ```
3. For Video:
   ```jsx
   <video autoPlay loop muted className="w-full rounded">
     <source src="/troll.mp4" type="video/mp4" />
   </video>
   ```

## Customizing Text Content

### Landing Page Messages

**File:** `src/components/LandingPage.jsx`

- Main heading (line 24): Change "Sakshi.exe"
- Subheading (line 27): Change "2025 Upgrade Complete"
- Stats (lines 35-50): Modify the percentage values
- Tagline (line 54): Change the quote

### Chess Troll Messages

**File:** `src/components/ChessTroll.jsx`

- Troll messages array (lines 11-16): Modify the cycling messages
- Section title (line 63): Change the heading
- Description (line 66): Change the challenge text

### Flappy Bird Messages

**File:** `src/components/FlappyBird.jsx`

- Section title (line 122): Change the heading
- Game over message (line 226): Modify "SKILL ISSUE DETECTED"
- Score comparison (line 241): Change Sakshi's high score text

### AI Chat Personality

**File:** `src/components/AskSakshi.jsx`

- System prompt (lines 35-59): Customize the AI's personality and response style
- Initial message (line 7): Change the greeting
- Fallback responses (lines 73-79): Add custom responses when API fails

## Changing Colors

### Global Theme

**File:** `tailwind.config.js`

Change the purple theme by modifying color classes throughout components:
- `purple-600` → `blue-600` (or any color)
- `purple-500` → `blue-500`
- etc.

### Glow Effects

**File:** `src/index.css`

Lines 10-26: Modify the rgba values to change glow colors:
```css
.glow-text {
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.5), /* Change this */
               0 0 20px rgba(59, 130, 246, 0.3),
               0 0 30px rgba(59, 130, 246, 0.2);
}
```

### Background

**File:** `src/components/LandingPage.jsx` (line 16)

Change gradient colors:
```jsx
className="... bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900"
```

## Adding Sound Effects

### Vine Boom Sound (Flappy Bird)

**Location:** `src/components/FlappyBird.jsx` around line 65

1. Add `vine-boom.mp3` to `public/` folder
2. Uncomment line 65:
   ```javascript
   new Audio('/vine-boom.mp3').play().catch(() => {});
   ```

### Chess Section Sound

Add sound when opening modal or clicking chessboard by adding:
```javascript
const playSound = () => {
  new Audio('/your-sound.mp3').play().catch(() => {});
};
```

## Animations

All animations are defined in `tailwind.config.js`:
- `animate-float`: Floating effect
- `animate-slide-up`: Slide up on load
- `animate-fade-in`: Fade in
- `animate-glitch`: Glitch effect

Modify timings in the `keyframes` section (lines 14-35).

## DeepSeek API Setup

1. Get API key: https://platform.deepseek.com/
2. Create `.env` file (copy from `.env.example`):
   ```
   VITE_DEEPSEEK_API_KEY=your_key_here
   ```
3. The AI will use your custom system prompt from `AskSakshi.jsx`

## Quick Tips

- All placeholder text is marked with `[placeholder]` or comments
- Use `public/` for assets referenced with `/filename`
- Use `src/assets/` for assets imported in components
- Dark mode is default - body has `bg-gray-900`
- Responsive breakpoints: `md:` for tablets, `lg:` for desktop

---

Need help? Check the main README.md or open an issue on GitHub!
