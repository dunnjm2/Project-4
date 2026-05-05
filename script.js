const form = document.getElementById("itemForm");
const input = document.getElementById("nameInput");
const container = document.getElementById("itemsContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function fetchItems() {
  loading.style.display = "block";
  error.textContent = "";

  try {
    const res = await fetch("/api/items");
    const data = await res.json();

    container.innerHTML = "";

    data.data.forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.textContent = item.name;
      container.appendChild(div);
    });

  } catch (err) {
    error.textContent = "Failed to load items";
  }

  loading.style.display = "none";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: input.value })
    });

    if (!res.ok) {
      throw new Error();
    }

    input.value = "";
    fetchItems();

  } catch (err) {
    error.textContent = "Failed to add item";
  }
});

fetchItems();
