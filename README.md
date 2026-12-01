# Password Generator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A clean, dark-themed web page that generates strong random passwords — pick the length, choose which character sets to include, and copy the result with one click. No frameworks, no build step: just open it in a browser.

Part of my daily mini-project streak (Day 3) — small, finished, working projects, shipped the same day.

## ✨ Features

- **Length slider** — 8 to 32 characters, with the chosen length shown live
- **Character set toggles** — uppercase letters, numbers, and symbols (lowercase always on)
- **Cryptographically secure randomness** — built on `crypto.getRandomValues`, not `Math.random`
- **One-click copy** — copies to the clipboard, with a "Copied!" confirmation

## 🚀 How to Run

Just open `index.html` in any modern web browser. That's it — no server, no install.

```bash
git clone https://github.com/prasadkumar13/password-generator.git
```

## ⚙️ How It Works

1. The selected character sets are combined into one pool
2. `crypto.getRandomValues()` fills an array with secure random numbers
3. Each number picks one character from the pool (`value % pool.length`)
4. The characters are joined into the final password and displayed

`Math.random` is predictable — its sequence can be guessed. `crypto.getRandomValues` is the browser's security-grade random source, which is what a password tool should use.

## 🎨 Designer Version

A full motion-design reinterpretation of this project — React, Tailwind CSS, and Motion, with a glassmorphic UI and ambient video hero — lives in its own repo: [password-generator-designer-version](https://github.com/prasadkumar13/password-generator-designer-version).

## 📁 Project Structure

```
├── index.html   # Page markup
├── style.css    # Dark theme, centered card layout
└── script.js    # Generation + clipboard logic
```

## 👨‍💻 Author

**Prasad Kumar Pradhan** — CSE (AI & ML) undergraduate at GITA Autonomous College, Bhubaneswar.

- GitHub: [@prasadkumar13](https://github.com/prasadkumar13)
- LinkedIn: [prasad-kumar](https://www.linkedin.com/in/prasad-kumar-b47bb7378)
