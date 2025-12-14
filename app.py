from flask import Flask, render_template, request, jsonify
import hashlib
import requests

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/check_breach", methods=["POST"])
def check_breach():
    data = request.get_json()
    password = data.get("password", "")

    # Hash password using SHA-1 (this is required by HaveIBeenPwned)
    sha1_hash = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()
    prefix = sha1_hash[:5]
    suffix = sha1_hash[5:]

    # Call the HIBP API using k-anonymity 
    url = f"https://api.pwnedpasswords.com/range/{prefix}"
    response = requests.get(url)

    if response.status_code != 200:
        return jsonify({"error": "API error occurred."}), 500

    # Check if suffix appears in response
    breached = False
    count = 0
    for line in response.text.splitlines():
        hash_suffix, times = line.split(":")
        if hash_suffix == suffix:
            breached = True
            count = times
            break

    return jsonify({"breached": breached, "count": count})


if __name__ == "__main__":
    app.run()
