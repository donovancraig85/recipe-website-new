import { db, storage } from "./firebase.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const form = document.getElementById("uploadForm");
const fileInput = document.getElementById("fileInput");
const output = document.getElementById("output");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const file = fileInput.files[0];
  if (!file) return;

  // Upload raw file to Firebase Storage
  const storageRef = ref(storage, `uploads/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  const fileUrl = await getDownloadURL(storageRef);

  // Send raw binary file to Azure Function
  const AZURE_FUNCTION_URL =
    "https://recipe-extractor-dac-abaqbhdweyfhcrfb.eastus-01.azurewebsites.net/api/ReadFile?code=8F53wU4Qly6zGZ0GxOk25OV9FzyviiaouF4F9YUVkgImAzFuCsyDoQ==";

  const response = await fetch(AZURE_FUNCTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": file.type
    },
    body: file // RAW BINARY — required for Node 22/24
  });

  if (!response.ok) {
    output.textContent = "Error: " + response.status;
    return;
  }

  const result = await response.json();

  // Save structured recipe to Firestore
  await addDoc(collection(db, "recipes"), {
    rawText: result.rawText,
    ingredients: result.ingredients || [],
    directions: result.directions || [],
    sourceFileUrl: fileUrl,
    createdAt: new Date().toISOString()
  });

  output.textContent = JSON.stringify(result, null, 2);
});
