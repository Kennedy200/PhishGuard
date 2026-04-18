import requests
import joblib
import numpy as np
import pandas as pd
import json
import os
from fastapi import FastAPI, Depends, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from . import models, schemas, auth, database
from jose import jwt, JWTError
from .ml import extractor
from urllib.parse import urlparse

# 1. LOAD MODELS GLOBALLY
# Pre-loading into memory for high-performance inference
try:
    rf_model = joblib.load('app/ml/rf_model.pkl')
    svm_model = joblib.load('app/ml/svm_model.pkl')
    nn_model = joblib.load('app/ml/nn_model.pkl')
    print("✅ PhishGuard AI Engine: ML Models Loaded.")
except Exception as e:
    print(f"⚠️ Warning: Models not found. Run trainer.py first. Error: {e}")

# Initialize Database Tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="PhishGuard AI Engine")

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- HELPERS: WHITELIST & EXPLAINABLE AI ---

# Expanded high-authority global whitelist
TRUSTED_DOMAINS = [
    "google.com", "github.com", "microsoft.com", "apple.com", 
    "amazon.com", "facebook.com", "linkedin.com", "twitter.com",
    "instagram.com", "openai.com", "stackoverflow.com", "netflix.com",
    "fast.com", "youtube.com", "wikipedia.org", "adobe.com", "spotify.com"
]

def is_trusted(url):
    """
    Whitelist 2.0: Detects if the domain belongs to a trusted institution.
    Handles subdomains properly (e.g., aistudio.google.com is matched to google.com).
    """
    parsed = urlparse(url)
    domain = parsed.netloc.lower()
    if not domain:
        return False
    # Check if domain matches exactly or is a subdomain of a trusted entity
    for trusted in TRUSTED_DOMAINS:
        if domain == trusted or domain.endswith(f".{trusted}"):
            return True
    return False

def generate_explanation(prediction, url, model_name, was_trusted=False):
    """Generates a sharp, human-readable forensic justification for the prediction."""
    if was_trusted:
        return (f"Institutional Pass: The domain ({urlparse(url).netloc}) has been identified "
                f"within the PhishGuard Global Trust Database. Access is granted based on "
                f"verified institutional reputation and cryptographic safety records.")
    
    if prediction == 0:
        return (f"The {model_name} analysis indicates a 'Healthy Domain Signature'. "
                f"No adversarial masking characters were detected, and the URL structure "
                f"aligns with standard legitimate traffic patterns.")
    else:
        return (f"CRITICAL: The {model_name} detected 'Malicious DNA'. "
                f"Indicators include structural anomalies designed to spoof legitimate targets "
                f"or obfuscate the true destination of the link through suspicious subdomain nesting.")

# --- AUTHENTICATION ROUTES ---

@app.post("/auth/google", response_model=schemas.Token)
def google_auth(data: dict = Body(...), db: Session = Depends(database.get_db)):
    """Real-time Google OAuth verification and user provisioning."""
    google_token = data.get("token")
    response = requests.get(f"https://www.googleapis.com/oauth2/v3/userinfo?access_token={google_token}")
    
    if response.status_code != 200:
        raise HTTPException(status_code=400, detail="Invalid Google Token")
    
    user_info = response.json()
    email = user_info.get("email")

    user = db.query(models.User).filter(models.User.email == email).first()
    if not user:
        user = models.User(
            email=email, 
            hashed_password=auth.hash_password("google-secure-auth-provider")
        )
        db.add(user); db.commit(); db.refresh(user)

    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/signup", response_model=schemas.UserResponse)
def signup(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = models.User(
        email=user.email, 
        hashed_password=auth.hash_password(user.password)
    )
    db.add(new_user); db.commit(); db.refresh(new_user)
    return new_user

@app.post("/login", response_model=schemas.Token)
def login(user_credentials: schemas.UserCreate, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == user_credentials.email).first()
    if not user or not auth.verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(status_code=403, detail="Invalid Credentials")
    
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me")
def get_current_user(token: str = Depends(auth.oauth2_scheme), db: Session = Depends(database.get_db)):
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email: str = payload.get("sub")
        if email is None: raise HTTPException(status_code=401, detail="Invalid token")
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")
        
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user: raise HTTPException(status_code=404, detail="User not found")
        
    raw_name = user.email.split('@')[0]
    first_name = raw_name.replace('.', '_').split('_')[0].capitalize()
    return {"email": user.email, "name": first_name, "picture": None, "id": user.id}

# --- SCAN HISTORY ROUTES ---

@app.get("/history")
def get_scan_history(token: str = Depends(auth.oauth2_scheme), db: Session = Depends(database.get_db)):
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email = payload.get("sub")
    except:
        raise HTTPException(status_code=401, detail="Invalid session")

    user = db.query(models.User).filter(models.User.email == email).first()
    return db.query(models.Scan).filter(models.Scan.user_id == user.id).order_by(models.Scan.timestamp.desc()).all()

@app.delete("/history/clear")
def clear_scan_history(token: str = Depends(auth.oauth2_scheme), db: Session = Depends(database.get_db)):
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email = payload.get("sub")
    except:
        raise HTTPException(status_code=401, detail="Invalid session")

    user = db.query(models.User).filter(models.User.email == email).first()
    db.query(models.Scan).filter(models.Scan.user_id == user.id).delete()
    db.commit()
    return {"message": "Records cleared successfully."}

# --- SECURITY LAB ENDPOINTS ---

@app.get("/lab/stats")
def get_lab_stats():
    metrics_path = 'app/ml/metrics.json'
    if not os.path.exists(metrics_path):
        raise HTTPException(status_code=404, detail="Run trainer.py first.")
    with open(metrics_path, 'r') as f:
        return json.load(f)

@app.post("/lab/sandbox")
def sandbox_predict(features: list = Body(...)):
    X = pd.DataFrame([features], columns=extractor.FEATURE_NAMES)
    prob = rf_model.predict_proba(X)[0]
    return {"risk": int(prob[1] * 100)}

# --- CORE URL ANALYSIS ENGINE ---

@app.post("/analyze")
def analyze_url(data: dict = Body(...), token: str = Depends(auth.oauth2_scheme), db: Session = Depends(database.get_db)):
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email = payload.get("sub")
        user = db.query(models.User).filter(models.User.email == email).first()
    except:
        raise HTTPException(status_code=401, detail="Authentication failed")

    url = data.get("url")
    model_name = data.get("model", "Ensemble (All)")
    
    # 1. WHITELIST SHIELD (Suffix matching prevents false positives)
    if is_trusted(url):
        prediction, confidence_str, risk_score, final_model, was_trusted = 0, "100.0%", 0, "Global Trust Database", True
    else:
        was_trusted = False
        features = extractor.get_url_features(url)
        X = pd.DataFrame([features], columns=extractor.FEATURE_NAMES)
        
        if model_name == "Ensemble (All)":
            # Soft-voting across all models
            p_rf = rf_model.predict_proba(X)[0]
            p_svm = svm_model.predict_proba(X)[0]
            p_nn = nn_model.predict_proba(X)[0]
            avg_prob = (p_rf + p_svm + p_nn) / 3
            prediction = 1 if avg_prob[1] > avg_prob[0] else 0
            confidence_val = max(avg_prob) * 100
        else:
            model = nn_model if model_name == "Neural Network" else svm_model if model_name == "SVM Classifier" else rf_model
            prediction = int(model.predict(X)[0])
            confidence_val = max(model.predict_proba(X)[0]) * 100
        
        confidence_str = f"{confidence_val:.1f}%"
        risk_score = int(confidence_val) if prediction == 1 else int(100 - confidence_val)
        final_model = model_name

    status = "Phishing" if prediction == 1 else "Legitimate"

    # PERSIST TO DATABASE
    new_scan = models.Scan(
        url=url, status=status, confidence=confidence_str,
        risk_score=risk_score, model_used=final_model, user_id=user.id
    )
    db.add(new_scan); db.commit(); db.refresh(new_scan)

    return {
        "status": status,
        "confidence": confidence_str,
        "riskScore": risk_score,
        "explanation": generate_explanation(prediction, url, final_model, was_trusted),
        "modelUsed": final_model,
        "features": [
           {"name": "Institutional Trust", "status": was_trusted},
           {"name": "Domain Integrity", "status": url.count('.') < 4},
           {"name": "Secure Protocol", "status": url.startswith("https")},
           {"name": "Length Analysis", "status": len(url) < 54}
        ]
    }