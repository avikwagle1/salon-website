document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('bookingForm');
  const bookingMessage = document.getElementById('bookingMessage');

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      name: bookingForm.name.value.trim(),
      phone: bookingForm.phone.value.trim(),
      service: bookingForm.service.value,
      date: bookingForm.date.value,
      time: bookingForm.time.value,
      notes: bookingForm.notes.value.trim()
    };
    if (!data.name || !data.phone || !data.service || !data.date || !data.time) {
      bookingMessage.textContent = 'Please fill all required fields correctly.';
      return;
    }

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      bookingMessage.textContent = result.message;
      if (res.ok) bookingForm.reset();
      setTimeout(()=> bookingMessage.textContent = '', 5000);
    } catch (err) {
      bookingMessage.textContent = 'Server error, try again later.';
      console.error(err);
    }
  });
});
