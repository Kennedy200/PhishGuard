import pandas as pd
import joblib
import json
import os
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neural_network import MLPClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

def train_with_real_data():
    data_path = 'app/ml/dataset.csv'
    if not os.path.exists(data_path):
        print("❌ Dataset not found.")
        return

    df = pd.read_csv(data_path)
    X = df.drop(['Domain', 'Label'], axis=1)
    y = df['Label']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 1. Random Forest (Primary Model)
    rf = RandomForestClassifier(n_estimators=100, random_state=42)
    rf.fit(X_train, y_train)
    joblib.dump(rf, 'app/ml/rf_model.pkl')

    # Save Metrics for the Lab
    y_pred = rf.predict(X_test)
    metrics = {
        "accuracy": round(accuracy_score(y_test, y_pred) * 100, 2),
        "precision": round(precision_score(y_test, y_pred) * 100, 2),
        "recall": round(recall_score(y_test, y_pred) * 100, 2),
        "f1_score": round(f1_score(y_test, y_pred) * 100, 2),
        "feature_importance": [
            {"name": col, "value": round(imp * 100, 2)} 
            for col, imp in zip(X.columns, rf.feature_importances_)
        ]
    }
    with open('app/ml/metrics.json', 'w') as f:
        json.dump(metrics, f)

    # 2. SVM
    svm = SVC(probability=True, random_state=42)
    svm.fit(X_train, y_train)
    joblib.dump(svm, 'app/ml/svm_model.pkl')

    # 3. Neural Network
    nn = MLPClassifier(hidden_layer_sizes=(100, 50), max_iter=1000, random_state=42)
    nn.fit(X_train, y_train)
    joblib.dump(nn, 'app/ml/nn_model.pkl')

    print("✅ All models retrained and metrics saved.")

if __name__ == "__main__":
    train_with_real_data()