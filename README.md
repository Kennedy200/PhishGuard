# Detecting Phishing Websites Using Machine Learning Techniques
**Student Name:** Mobolaji-James Timilehin Adedamola  
**Matric No:** 22/10947  
**Department:** Computer Science, Caleb University Lagos

---

## 📌 Project Overview
PhishGuard is a high-performance cybersecurity terminal developed as a final year research project. The system utilizes an **Ensemble Machine Learning Architecture** to classify URLs as either legitimate or phishing threats. By analyzing 16 distinct heuristic features, the system provides real-time forensics, explainable AI justifications, and automated reporting.

### Core Technical Objectives Met:
1. **Comparative Analysis:** Implementation of Random Forest, SVM, and Neural Network models.
2. **Feature Extraction:** Automated 16-dimensional vectorization of raw URL strings.
3. **Institutional Security:** Integrated Global Trust Whitelist to reduce false positives.
4. **Explainable AI (XAI):** Human-readable justifications for model decisions.

---

## 🛠️ System Architecture
- **Frontend:** React 18, TypeScript, Tailwind CSS, Framer Motion (Animations), Recharts (Analytics).
- **Backend:** FastAPI (Python 3.11+), SQLAlchemy ORM.
- **Database:** SQLite (Relational storage for User Accounts and Scan History).
- **AI Models:** Scikit-Learn (Random Forest, SVM, MLP Neural Network).

---

## ⚙️ Installation & Environment Setup

### 1. Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Create virtual environment: `python -m venv venv`
3. Activate environment:
   - Windows: `source venv/Scripts/activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`

### 2. Machine Learning Initialization (Crucial)
You must train the models before the API can perform analysis:
1. Download the raw dataset: `python download_data.py`
2. Run the trainer: `python -m app.ml.trainer`
*(This will generate `.pkl` and `metrics.json` files in `app/ml/`)*

### 3. Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install Node packages: `npm install`
3. Start the dev server: `npm run dev`

---

## 🚀 Usage Guide
1. Start the backend: `uvicorn app.main:app --reload`
2. Open `http://localhost:5173` in your browser.
3. Sign up or use **Google Authentication** to access the terminal.
4. Use the **URL Scanner** to analyze any link.
5. Use the **Security Lab** to view live model performance and test adversarial features.
6. Export results via the **Export Forensics** button to generate a PDF report.

---
© 2026 PhishGuard Research Project. Final Year Submission. All Rights Reserved.
---# PhishGuard
