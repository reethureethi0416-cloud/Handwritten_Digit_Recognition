# Handwritten Digit Recognition

A Deep Learning project that recognizes handwritten digits (0–9) using a Convolutional Neural Network (CNN).

## Technologies Used
- Python
- TensorFlow / Keras
- Flask
- HTML, CSS, JavaScript
- MNIST Dataset

## Model Performance
- Model: Convolutional Neural Network (CNN)
- Test Accuracy: 99.07%

## Features
- Upload handwritten digit images
- Preview uploaded images
- Predict handwritten digits from 0 to 9
- Display prediction confidence
- Reset and upload another image

## Project Structure
```text
Handwritten_Digit_Recognition/
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
├── app.py
├── train_model.py
├── digit_model.keras
├── README.md
└── .gitignore
```

## How to Run

1. Clone the repository.
2. Install the required packages:
   `pip install tensorflow flask pillow`
3. Run the application:
   `python app.py`
4. Open `http://127.0.0.1:5000` in your browser.

## Author
Sri Reethika S