# Sakshi.exe - 2025 Upgrade Complete 🚀

A playful, meme-style React website celebrating Sakshi's improvement journey in 2025. Built with React, Vite, and Tailwind CSS.

## Features

### 1. Landing Page
- Animated hero section with floating emojis
- Glowing text effects
- Smooth transitions
- "Patch notes" style stats display

### 2. Chess Troll Section
- Interactive modal with animated troll messages
- Confetti animation on "victory"
- Placeholder for custom images (Sakshi photo & chessboard)

### 3. Flappy Bird Game (Cursed Version)
- Fully playable Flappy Bird clone
- Collision detection
- Score tracking
- Troll overlay on game over with "skill issue" message
- Placeholders for custom bird and pipe images

### 4. Ask Sakshi AI Chat
- Chat interface with typing animations
- DeepSeek API integration for troll responses
- Fallback responses if API is not configured
- Safe trolling (no harmful advice)

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **canvas-confetti** - Confetti animations
- **DeepSeek API** - AI-powered troll responses

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/omcodesforfun/sakshi-upgrade-2025.git
cd sakshi-upgrade-2025
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure DeepSeek API (Optional)

The AI chat section uses DeepSeek API. To enable it:

1. Get your API key from [DeepSeek Platform](https://platform.deepseek.com/)
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Add your API key to `.env`:
   ```
   VITE_DEEPSEEK_API_KEY=your_actual_api_key_here
   ```

**Note:** The chat works without the API key using fallback troll responses!

### 4. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to link your project

4. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add `VITE_DEEPSEEK_API_KEY` with your API key

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/omcodesforfun/sakshi-upgrade-2025.git
   git push -u origin main
   ```

2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables:
   - `VITE_DEEPSEEK_API_KEY`: Your DeepSeek API key
7. Click "Deploy"

## Customization

### Adding Custom Images

Replace these placeholders with your own images:

1. **Sakshi Photo** (ChessTroll.jsx:87-92)
   - Add your image to `/src/assets/`
   - Import and use: `<img src={sakshiImage} alt="Sakshi" />`

2. **Chessboard** (ChessTroll.jsx:113-140)
   - Replace the generated chessboard with your image

3. **Flappy Bird Assets** (FlappyBird.jsx)
   - Bird image: Line 139-153
   - Pipe images: Line 156-186

4. **Troll Video/GIF** (FlappyBird.jsx:224-232)
   - Add your video/GIF to `/public/`
   - Replace placeholder with `<video>` or `<img>` tag

### Modifying Colors

The site uses a purple/dark theme. To change colors:

- Edit `tailwind.config.js` for global theme changes
- Modify component classes for specific sections
- Update glow effects in `src/index.css`

### Changing Text Content

All text is in the component files:
- `LandingPage.jsx` - Hero section text
- `ChessTroll.jsx` - Troll messages (line 11-16)
- `FlappyBird.jsx` - Game over messages
- `AskSakshi.jsx` - Chat personality (system prompt, line 35-59)

## Project Structure

```
sakshi-upgrade-2025/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── LandingPage.jsx
│   │   ├── MainPage.jsx
│   │   ├── ChessTroll.jsx
│   │   ├── FlappyBird.jsx
│   │   └── AskSakshi.jsx
│   ├── assets/          # Images, fonts, etc.
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles + Tailwind
├── .env.example         # Environment variables template
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT - Feel free to use this for your own troll projects!

## Credits

Made with 💜 and trolling intent

GitHub: [@omcodesforfun](https://github.com/omcodesforfun)

---

**Warning:** May contain excessive confidence and trolling 😏
