# 🚀 AI Landing Page Personalizer

A simple AI-inspired system that dynamically personalizes an existing landing page based on ad creative input using rule-based CRO principles.

---

## 🔍 Overview

This project allows users to:

- Input a landing page URL  
- Input ad creative text  
- Generate a **personalized version of the same page**  

Instead of building a new page, the system **modifies the existing page dynamically**, aligning it with the ad intent.

---

## ⚙️ How It Works (Flow)

1. User enters:
   - Landing page URL  
   - Ad text (e.g., "50% OFF Books Today")

2. Frontend sends request to:
3. 3. Backend:
- Fetches raw HTML of the page  
- Cleans scripts & styles (for safe rendering)  
- Applies rule-based transformations  

4. Personalization includes:
- Headline modification  
- Dynamic urgency messaging  
- CTA injection  
- Highlighting key content  
- Personalized banner  

5. Modified HTML is returned and rendered inside an iframe.

---

## 🧠 Personalization Logic

The system uses simple rule-based logic:

- If ad contains **"discount" / "off"** → show urgency CTA  
- If ad contains **"free"** → highlight free offer  
- If ad contains **"new"** → promote new arrivals  

This simulates a lightweight personalization engine aligned with CRO principles.

---

## 🏗️ Tech Stack

- **Frontend:** Next.js (React)  
- **Backend:** Next.js API Routes  
- **Rendering:** iframe (for original page preservation)  
- **Logic:** HTML transformation using JavaScript  

---

## 🎯 Key Design Decisions

- ✔ Modify existing page instead of rebuilding  
- ✔ Keep system lightweight (no headless browser)  
- ✔ Use rule-based logic for explainability  
- ✔ Focus on CRO improvements (CTA, urgency, visibility)

---

## ⚠️ Limitations

- Works best on **static or semi-structured websites**  
- JS-heavy websites may not render correctly  
- Removing scripts/styles can affect layout  

---

## 🔧 How Challenges Were Handled

### Random Changes
- Controlled via rule-based logic instead of random edits  

### Broken UI
- Removed scripts to avoid JS conflicts  
- Added base tag to fix asset loading  

### Hallucinations
- No AI generation — only transformation of existing content  

### Inconsistent Output
- Same rules applied consistently for similar inputs  

---

## 🚀 Future Improvements

- Use Puppeteer / Playwright for dynamic sites  
- Add AI/NLP for better content understanding  
- Smarter product-level personalization  
- Better UI styling preservation  

---

## 🌐 Live Demo

👉 (Add your deployed link here)

---

## 📦 Setup

```bash
git clone https://github.com/yourusername/ai-landing-personalizer
cd ai-landing-personalizer
npm install
npm run dev
