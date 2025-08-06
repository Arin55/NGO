document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = this[0].value;
  const email = this[1].value;
  const message = this[2].value;

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();
    if (data.success) {
      alert("✅ Message sent successfully!");
      this.reset();
    } else {
      alert("❌ Failed to send message. Please try again.");
    }
  } catch (err) {
    console.error("Error:", err);
    alert("❌ Something went wrong. Check console.");
  }
});
