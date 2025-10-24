# 🎰 Genre Roulette

A beautiful web app that lets you discover random music genres from Spotify with a slot machine-style animation!

## ✨ Features

- 🎲 Spin the wheel to get a random music genre
- 🎵 Instantly play the genre on Spotify
- 🎰 Beautiful slot machine animation
- 📱 Fully responsive mobile-first design
- 🔐 Secure Spotify OAuth integration

## 🚀 Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a Spotify App:**
   - Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Add `http://localhost:5173/callback` as a Redirect URI
   - Copy your Client ID

3. **Configure environment:**
   - Open `.env.local`
   - Replace `your_client_id_here` with your Spotify Client ID

4. **Run the app:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - Click "Connect with Spotify"
   - Start spinning!

## 🎨 Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Spotify Web API

## 🎯 How It Works

1. Connect your Spotify account using OAuth 2.0 (PKCE flow)
2. The app fetches all available genre seeds from Spotify
3. Click "Spin the Wheel" to trigger the slot machine animation
4. A random genre is selected with a smooth slowdown effect
5. Click "Play on Spotify" to explore the genre

## 📱 Mobile Support

Fully optimized for mobile devices with touch-friendly controls and responsive design.

---

Made with ❤️ and Spotify API
