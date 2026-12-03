
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate-profile", methods=["POST"])
def generate_profile():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image = data.get("image", "").strip()

    if not name or not bio or not image:
        return jsonify({"error": "All fields are required"}), 400

    profile = {
        "name": name,
        "bio": bio,
        "image": image
    }

    return jsonify({
        "message": "Profile generated successfully!",
        "profile": profile
    })

if __name__ == "__main__":
    app.run(debug=True)
