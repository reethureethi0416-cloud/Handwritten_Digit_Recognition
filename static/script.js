const imageInput = document.getElementById("imageInput");
const browseBtn = document.getElementById("browseBtn");
const dropArea = document.getElementById("dropArea");

const previewContainer = document.getElementById("previewContainer");
const previewImage = document.getElementById("previewImage");
const fileName = document.getElementById("fileName");

const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");
const predictedDigit = document.getElementById("predictedDigit");
const confidence = document.getElementById("confidence");
const probabilities = document.getElementById("probabilities");

let selectedFile = null;

// OPEN FILE SELECTOR

browseBtn.addEventListener("click", () => {
    imageInput.click();
});

// FILE SELECTION

imageInput.addEventListener("change", (event) => {
    handleFile(event.target.files[0]);
});

// HANDLE IMAGE

function handleFile(file) {

    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
        alert("Please upload a PNG or JPG image.");
        return;
    }

    selectedFile = file;

    const reader = new FileReader();

    reader.onload = (event) => {
        previewImage.src = event.target.result;
    };

    reader.readAsDataURL(file);

    fileName.textContent = file.name;

    previewContainer.hidden = false;
    result.hidden = true;
    resetBtn.hidden = true;
}

// DRAG AND DROP

dropArea.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (event) => {

    event.preventDefault();

    dropArea.classList.remove("dragover");

    const file = event.dataTransfer.files[0];

    handleFile(file);
});

// PREDICTION

predictBtn.addEventListener("click", async () => {

    if (!selectedFile) {
        alert("Please select an image first.");
        return;
    }

    predictBtn.disabled = true;
    predictBtn.textContent = "Recognizing...";

    const formData = new FormData();

    formData.append("image", selectedFile);

    try {

        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed");
        }

        predictedDigit.textContent = data.digit;

        confidence.textContent =
            `Confidence: ${data.confidence}%`;

        probabilities.innerHTML = "";

        data.probabilities.forEach((value, index) => {

            const label = document.createElement("label");

            label.textContent = `Digit ${index}: ${value}%`;

            const bar = document.createElement("progress");

            bar.max = 100;
            bar.value = value;

            probabilities.appendChild(label);
            probabilities.appendChild(bar);

        });

        result.hidden = false;
        resetBtn.hidden = false;

    } catch (error) {

        alert("Error: " + error.message);

    } finally {

        predictBtn.disabled = false;
        predictBtn.textContent = "Recognize Digit →";

    }

});

// RESET / UPLOAD ANOTHER IMAGE

resetBtn.addEventListener("click", () => {

    selectedFile = null;

    imageInput.value = "";
    previewImage.src = "";
    fileName.textContent = "";

    previewContainer.hidden = true;
    result.hidden = true;
    resetBtn.hidden = true;

    predictedDigit.textContent = "0";
    confidence.textContent = "";
    probabilities.innerHTML = "";

    predictBtn.disabled = false;
    predictBtn.textContent = "Recognize Digit →";

});