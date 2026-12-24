from flask import Flask, render_template, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image, ImageOps
import io

app = Flask(__name__)

model = tf.keras.models.load_model("digit_model.keras")

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        file = request.files.get("image")

        if not file:
            return jsonify({"error": "Please upload an image"}), 400

        image = Image.open(io.BytesIO(file.read())).convert("L")
        image = ImageOps.invert(image)
        image = ImageOps.pad(image, (28, 28))

        image_array = np.array(image).astype("float32") / 255.0
        image_array = image_array.reshape(1, 28, 28, 1)

        predictions = model.predict(image_array, verbose=0)[0]

        digit = int(np.argmax(predictions))

        return jsonify({
            "digit": digit,
            "confidence": round(float(np.max(predictions)) * 100, 2),
            "probabilities": [
                round(float(x) * 100, 2)
                for x in predictions
            ]
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)