const API_URL = "http://localhost:5000";

// Fetch feedbacks when page loads
window.onload = fetchFeedbacks;

async function submitFeedback() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const rating = document.getElementById("rating").value;

  if (!name || !email || !message) {
    alert("⚠️ Please fill all fields before submitting!");
    return;
  }

  const data = { name, email, message, rating };

  try {
    const res = await fetch(`${API_URL}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    document.getElementById("response").innerText = result.message;

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
    document.getElementById("rating").value = "5";

    fetchFeedbacks(); // Refresh feedback list
  } catch (err) {
    document.getElementById("response").innerText = "❌ Error submitting feedback!";
  }
}

async function fetchFeedbacks() {
  try {
    const res = await fetch(`${API_URL}/feedbacks`);
    const feedbacks = await res.json();

    const container = document.getElementById("feedback-container");
    container.innerHTML = "";

    feedbacks.forEach(fb => {
      const item = document.createElement("div");
      item.className = "feedback-item";
      item.innerHTML = `
        <h3>${fb.name}</h3>
        <p>${fb.message}</p>
        <div class="rating">${"⭐".repeat(fb.rating)}</div>
        <small>${new Date(fb.createdAt).toLocaleString()}</small>
      `;
      container.appendChild(item);
    });
  } catch {
    console.log("Failed to load feedbacks");
  }
}
