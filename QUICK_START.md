# Quick Start Guide

Get your website running in 3 minutes!

## 1. Install & Run (First Time)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser

## 2. Test the Features

### Landing Page
- ✅ Animated hero section with floating emojis
- ✅ Glowing text effects
- ✅ Click "Explore The Journey" button

### Chess Troll Section
- ✅ Click "Try to Win Against Sakshi"
- ✅ Watch troll messages cycle
- ✅ Click the chessboard
- ✅ See confetti animation

### Flappy Bird Game
- ✅ Click to start
- ✅ Click/tap to make bird jump
- ✅ Hit a pipe or ground to see "SKILL ISSUE" troll

### AI Chat
- ✅ Type a question
- ✅ Get troll responses (fallback mode works without API)
- ✅ Test typing animation

## 3. Add Your API Key (Optional)

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your DeepSeek API key
# VITE_DEEPSEEK_API_KEY=your_key_here
```

Get your key: https://platform.deepseek.com/

## 4. Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm run preview
```

## 5. Deploy to Vercel

### Quick Deploy (Recommended)
```bash
npm install -g vercel
vercel
```

### Via GitHub
1. Push to GitHub
2. Connect repo on https://vercel.com
3. Add `VITE_DEEPSEEK_API_KEY` in environment variables
4. Deploy!

## Common Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run linter
```

## File Structure Overview

```
src/
├── components/
│   ├── LandingPage.jsx    # Hero section
│   ├── MainPage.jsx       # Container for all sections
│   ├── ChessTroll.jsx     # Chess troll feature
│   ├── FlappyBird.jsx     # Game component
│   └── AskSakshi.jsx      # AI chat
├── App.jsx                # Main app
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Customization Quick Links

- **Add images**: See CUSTOMIZATION_GUIDE.md
- **Change colors**: Edit components or tailwind.config.js
- **Modify text**: Edit component files directly
- **Add sounds**: Put in `public/` folder and reference as `/sound.mp3`

## Troubleshooting

### Build fails?
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Styles not working?
- Make sure `@import "tailwindcss"` is in `src/index.css`
- Check that `postcss.config.js` uses `@tailwindcss/postcss`

### API not working?
- Check `.env` file exists and has the key
- Restart dev server after adding `.env`
- Fallback responses work without API

## Project Info

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS 4
- **Animations**: Custom CSS + canvas-confetti
- **API**: DeepSeek (optional)

## Next Steps

1. ✅ Run the dev server and test all features
2. 📸 Add your custom images (see CUSTOMIZATION_GUIDE.md)
3. 🎨 Customize colors and text to your liking
4. 🚀 Deploy to Vercel
5. 🎉 Share with friends!

---

Built with 💜 and trolling intent
