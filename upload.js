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

  // Send file to backend extractor
  const fd = new FormData();
  fd.append("file", file);

  const extracted = await fetch(
  "https://recipe3-hvf5cpdrfuhrh8dx.centralus-01.azurewebsites.net/api/ReadFile?code=wtb2xpPBOPf_a6HLm-judNu1V47oOELmC4uWTrdG2PPrAzFuSR-zZQ==",
  {
    method: "POST",
    body: fd
  }
).then(r => r.json());

  // Save structured recipe to Firestore
  await addDoc(collection(db, "recipes"), {
    ...extracted,
    sourceFileUrl: fileUrl,
    createdAt: new Date().toISOString()
  });

  output.textContent = JSON.stringify(extracted, null, 2);
});
