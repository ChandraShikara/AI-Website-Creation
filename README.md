# 🤖 AI Automation Website Creation

An AI-powered Streamlit application that generates a complete **frontend website (HTML, CSS, JavaScript)** based on a natural language description using **Google Gemini (via LangChain)**.

The app automatically:
- Generates clean frontend code
- Saves files locally
- Packages them into a downloadable ZIP

---

## 🚀 Features

- 🧠 Uses **Google Gemini (gemini-2.5-flash)** for code generation
- 🎨 Enforces a **modern dark-themed UI**
- 📦 Outputs **HTML, CSS, and JavaScript**
- 🧩 Includes:
  - Header & footer
  - Skill progress bars
  - Project cards (Grid/Flexbox)
- ⬇️ One-click **ZIP download**
- ⚡ Simple, fast, frontend-only websites (no frameworks)

---

## 🛠️ Tech Stack

- **Python**
- **Streamlit**
- **LangChain**
- **Google Generative AI (Gemini)**
- **HTML / CSS / JavaScript**

---

## 📁 Project Structure

```
.
├── app.py # Main Streamlit application
├── index.html # Generated HTML file
├── styles.css # Generated CSS file
├── script.js # Generated JavaScript file
├── website_code.zip # Downloadable ZIP (generated)
├── .env # API key (NOT committed)
├── .gitignore
└── README.md

```


---

## 🔑 Environment Setup

### 1️⃣ Create a virtual environment (recommended)

```bash
python -m venv venv
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate         # Windows

pip install streamlit langchain-google-genai python-dotenv

GOOGLE_API_KEY=your_google_gemini_api_key_here

streamlit run app.py

```



