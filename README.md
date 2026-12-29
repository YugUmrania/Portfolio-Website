# 🌐 Yug Umrania — Personal Portfolio Website

> A clean, responsive personal portfolio website built with pure **HTML**, **CSS**, and **JavaScript** — no frameworks, no build tools, no dependencies. Just handcrafted code.

[![GitHub](https://img.shields.io/badge/GitHub-YugUmrania-181717?style=for-the-badge&logo=github)](https://github.com/YugUmrania)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Yug_Umrania-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/yug-umrania-368816331)
[![Portfolio](https://img.shields.io/badge/Status-In_Development-f59e0b?style=for-the-badge)](https://github.com/YugUmrania/portfolio)

---

## ✨ Features

- ⚡ **Typing animation** — Hero subtitle cycles through roles automatically
- 📱 **Fully responsive** — mobile hamburger menu, fluid grid layouts for all screen sizes
- 🧭 **Smart navbar** — hides on scroll down, reappears on scroll up (Samsung-style UX)
- 🖼️ **Certificate lightbox** — click any certificate to view it fullscreen; press `Esc` to close
- 🏅 **Curated certificates** — 9 selected credentials with a fullscreen lightbox
- 🎓 **Education timeline** — horizontal card layout with real stats (CGPA, grades, highlights)
- 🎯 **Scroll reveal animations** — elements fade in using Intersection Observer API
- 🔗 **Smooth scrolling** — works across all browsers including older Safari
- 🌫️ **Backdrop blur navbar** — glassmorphism effect with shadow on scroll
- 📂 **Lazy loading** — certificate thumbnails load on demand; full images open in the lightbox
- 📩 **Contact form + social links** — email, LinkedIn, GitHub, Twitter in one section

---

## 🗂️ Project Structure

```
portfolio/
│── index.html                          # Main single-page HTML file
│── README.md                           # You are here
│── yu-favicon.svg                      # Custom YU monogram favicon
│
├── css/
│   └── style.css                       # All styles — layout, animations, responsive
│
├── js/
│   └── script.js                       # Navbar, mobile menu, reveal, form handling
│
└── assets/
    ├── images/
    │   ├── profile.jpeg.webp           # Profile photo
    │   ├── Portfolio_image.png         # Portfolio screenshot
    │   ├── project_rapiddoc.webp       # RapidDoc project preview
    │   ├── project_cardeal.png         # Used Car project thumbnail
    │   ├── E_Commerce.png              # E-Commerce project thumbnail
    │   ├── Hebron_School.webp          # School image (Education section)
    │   ├── CHARUSAT_GATE.webp          # College image (Education section)
    │   └── certificates/
    │       ├── NPTEL_Introduction_to_Machine_Learning.webp/.pdf
    │       ├── Oracle_Agentic_AI_Certified_Foundations_Associate.webp/.pdf
    │       ├── Python_Essentials_for_MLOps.webp/.pdf
    │       ├── TCS_Tech_Day.png/.webp
    │       ├── Coursera/               # originals, not all displayed
    │       ├── Events/                # originals, not all displayed
    │       ├── Others Certificate/    # originals, not all displayed
    │       └── thumbs/                # thumbnails for displayed cards
    └── resume/
        └── Yug_Umrania_Resume.pdf      # Downloadable resume
```

---

## 📋 Sections

| # | Section | What's Inside |
|---|---|---|
| 1 | **Navbar** | Sticky, smart-hide, blur effect, mobile hamburger |
| 2 | **Hero** | Photo, name, typing animation, tagline, CTA buttons |
| 3 | **About Me** | Story cards — The Work, What Drives Me, The Vision + interest tags |
| 4 | **Skills** | 4 categorized skill cards + professional skill tags |
| 5 | **Projects** | 4 project cards with tech stack badges and GitHub links |
| 6 | **Certificates** | 9 curated certificates + fullscreen lightbox |
| 7 | **Education** | Horizontal flow — Hebron School → DEPSTAR CHARUSAT with stats |
| 8 | **Coding Profiles** | LeetCode & HackerRank badge links |
| 9 | **Contact** | Email, LinkedIn, GitHub, Twitter + contact form |
| 10 | **Footer** | Designed & Built by Yug Umrania © 2026 |

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **HTML5** | Semantic page structure, accessibility |
| **CSS3** | Flexbox & Grid layouts, animations, responsive design |
| **Vanilla JavaScript** | Smart navbar, typing effect, scroll reveal, mobile menu, contact form, lightbox |
| **Google Fonts** | Poppins (headings) + Inter (body) — loaded via CDN |
| **Inline SVG sprite** | All icons, no external request |

> ✅ **Zero frameworks. Zero build steps. Zero npm installs.** Open `index.html` and it works.

---

## 🚀 Projects Showcased

### 1. 📄 RapidDoc — AI Document Editor
An NLP-powered document editor that interprets natural language commands to modify PDF and DOCX files without destroying formatting. Includes intent classification, deterministic document editing, summarization, MCQ generation, live preview, and JWT authentication.

**Stack:** Python · FastAPI · React · NLP · MongoDB<br>
**Repo:** [RapidDoc](https://github.com/Vaghasiya-Jemit-kanaiyalal/RapidDoc)

---

### 2. 🚗 Used Car Price Prediction & Insights System
A machine learning web application that predicts the resale price of used cars based on inputs like brand, model, year, fuel type, transmission, ownership history, and kilometers driven. Includes data preprocessing, model training, and a custom frontend UI.

**Stack:** Python · Machine Learning · HTML · CSS · JavaScript  
**Repo:** [Used-Car-Price-Prediction-and-Insights-System](https://github.com/YugUmrania/Used-Car-Price-Prediction-and-Insights-System)

---

### 3. 🛒 E-Commerce Inventory Management System
A C++ console application built with OOP principles — handles product listing, cart management, and order summaries in a simulated e-commerce environment. Built as a team project (3 members).

**Stack:** C++ · Object-Oriented Programming  
**Repo:** [E---Commerce-Inventory-Management-System](https://github.com/YugUmrania/E---Commerce-Inventory-Management-System)

---

### 4. 🌐 Personal Portfolio Website
This very site — hand-coded from scratch with no templates or frameworks.

**Stack:** HTML · CSS · JavaScript  
**Repo:** [portfolio](https://github.com/YugUmrania/Portfolio-Website)

---

## 🎓 Certificates

A curated selection of credentials most relevant to machine learning, data science and programming. The originals of other certificates remain in the repository, but only these nine are shown on the site.

- NPTEL – Introduction to Machine Learning
- IBM Data Science Professional
- IBM Machine Learning with Python
- Oracle Agentic AI Certified Foundations Associate
- Edunet AI Foundation
- Certificate Course in Programming (C, C++)
- Foundations of Data Structures & Algorithm Analysis (Packt)
- Python Essentials for MLOps (Duke University)
- TCS Tech Day

Select any certificate on the site to view the full image in the lightbox.

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#f8fafc` |
| Section Alternate | `#f1f5f9` |
| Primary Accent | `#2563eb` |
| Primary Hover | `#1d4ed8` |
| Text – Main | `#0f172a` |
| Text – Sub | `#475569` |
| Font – Headings | Poppins 600 / 700 |
| Font – Body | Inter 400 / 500 / 600 |
| Transition | `all 0.3s ease` |

---

## 📬 Contact

| Platform | Link |
|---|---|
| 📧 Email | umraniayug4507@gmail.com |
| 💼 LinkedIn | [yug-umrania-368816331](https://linkedin.com/in/yug-umrania-368816331) |
| 🐙 GitHub | [YugUmrania](https://github.com/YugUmrania) |
| 🐦 Twitter / X | [@YugUmrania45](https://x.com/YugUmrania45) |
| 💻 LeetCode | [YugUmrania07](https://leetcode.com/u/YugUmrania07) |
| 🟩 HackerRank | [24dcs140](https://hackerrank.com/profile/24dcs140) |

---

## 📄 License

This project is open source and built by Yug Umrania available under the [MIT License](LICENSE).

---

<p align="center">Designed & Built by <strong>Yug Umrania</strong> © 2026</p>
