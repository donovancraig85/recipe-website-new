import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const container = document.getElementById("recipes");

async function loadRecipes() {
  const snapshot = await getDocs(collection(db, "recipes"));
  snapshot.forEach(doc => {
    const r = doc.data();

    const div = document.createElement("div");
    div.className = "recipe";

    div.innerHTML = `
      <h2>${r.name}</h2>
      <p><strong>Servings:</strong> ${r.servings || "N/A"}</p>
      <pre>${JSON.stringify(r, null, 2)}</pre>
      <hr>
    `;

    container.appendChild(div);
  });
}

loadRecipes();
