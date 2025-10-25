document.getElementById("messageForm").addEventListener("submit", function (event) {
  event.preventDefault(); // Mencegah reload halaman

  // Ambil nilai dari form
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // Ambil nilai jenis kelamin yang dipilih
  const genderInput = document.querySelector('input[name="jenis-kelamin"]:checked');
  const gender = genderInput ? genderInput.value : "";

  // Validasi sederhana
  if (name === "" || email === "" || phone === "" || message === "" || gender === "") {
    alert("Semua kolom harus diisi, termasuk jenis kelamin!");
    return;
  }

  if (!email.includes("@")) {
    alert("Email tidak valid!");
    return;
  }

  // Tampilkan output di bawah form
  const output = `
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;
  document.getElementById("output").innerHTML = output;

  // Update teks di banner (jika ada elemen dengan id="welcome-text")
  const welcomeText = document.getElementById("welcome-text");
  if (welcomeText) {
    welcomeText.textContent = `Hi ${name}, Welcome to our site!`;
  }

  // Reset form setelah submit
  document.getElementById("messageForm").reset();
});