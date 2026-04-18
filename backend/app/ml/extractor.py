import re
from urllib.parse import urlparse

# These MUST match the columns in your dataset.csv exactly
FEATURE_NAMES = [
    "Have_IP", "Have_At", "URL_Length", "URL_Depth", "Redirection", 
    "https_Domain", "TinyURL", "Prefix/Suffix", "DNS_Record", 
    "Web_Traffic", "Domain_Age", "Domain_End", "iFrame", 
    "Mouse_Over", "Right_Click", "Web_Forwards"
]

def get_url_features(url: str):
    """Extracts 16 features with improved logic to reduce false positives."""
    hostname = urlparse(url).netloc
    path = urlparse(url).path
    
    features = []

    # 1. Have_IP (Strict IPv4 check)
    ip_pattern = r"(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])"
    features.append(1 if re.search(ip_pattern, hostname) else 0)

    # 2. Have_At
    features.append(1 if "@" in url else 0)

    # 3. URL_Length (Dataset standard: < 54 is safe)
    features.append(1 if len(url) >= 54 else 0)

    # 4. URL_Depth (Count of slashes in path)
    features.append(path.count('/'))

    # 5. Redirection (// after protocol)
    features.append(1 if url.rfind("//") > 7 else 0)

    # 6. https_Domain (Phishing trick: putting https in the domain name)
    features.append(1 if "https" in hostname else 0)

    # 7. TinyURL (Commonly used in phishing)
    shortening_services = r"bit\.ly|goo\.gl|shorte\.st|go2l\.ink|x\.co|ow\.ly|t\.co|tinyurl|tr\.im|is\.gd|cli\.gs"
    features.append(1 if re.search(shortening_services, url) else 0)

    # 8. Prefix/Suffix (Checking for '-' in the main domain only)
    features.append(1 if "-" in hostname else 0)

    # 9-16. Placeholder Features (Padding to match the 16-feature model)
    while len(features) < 16:
        features.append(0)

    return features