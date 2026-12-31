from flask import Flask, jsonify
import json

app = Flask(__name__)

@app.route("/api/energy")
def get_energy_data():
    with open("energy_data.json") as f:
        data = json.load(f)
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True, port=5000)