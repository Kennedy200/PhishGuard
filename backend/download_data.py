import pandas as pd

# This is the RAW link to the dataset from your screenshot
url = "https://raw.githubusercontent.com/shreyagopal/Phishing-Website-Detection-by-Machine-Learning-Techniques/master/DataFiles/5.urldata.csv"

def download():
    print("Downloading real-world phishing dataset...")
    try:
        df = pd.read_csv(url)
        df.to_csv("app/ml/dataset.csv", index=False)
        print(f"✅ Success! Dataset saved with {len(df)} rows.")
        print("Columns found:", df.columns.tolist())
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    download()