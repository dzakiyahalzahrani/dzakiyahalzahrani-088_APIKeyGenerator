const registrationForm = document.getElementById('registrationForm');
const generateKeyBtn = document.getElementById('generateKeyBtn');
const saveDataBtn = document.getElementById('saveDataBtn');
const apiKeyField = document.getElementById('apiKeyField');
const messageElement = document.getElementById('message');

// --- Fungsi 1: GENERATE API KEY ---
generateKeyBtn.addEventListener('click', async () => {
    messageElement.textContent = 'Mencoba membuat key...';
    
    try {
        const response = await fetch('/api/generate-key', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}) // Kirim body kosong karena tidak butuh input
        });

        const data = await response.json();
        
        if (response.ok) {
            apiKeyField.value = data.apiKey;
            messageElement.textContent = '✅ API Key berhasil dibuat!';
            saveDataBtn.disabled = false; // Aktifkan tombol Save
        } else {
            messageElement.textContent = `❌ Gagal membuat Key: ${data.message}`;
        }
    } catch (error) {
        console.error('Error:', error);
        messageElement.textContent = '❌ Terjadi error pada koneksi server.';
    }
});


// --- Fungsi 2: REGISTER USER (SAVE DATA) ---
registrationForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    messageElement.textContent = 'Menyimpan data...';
    
    const userData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        apiKey: apiKeyField.value, // Ambil key yang sudah di-generate
    };
    
    // Validasi sederhana: pastikan API Key sudah ada
    if (!userData.apiKey) {
        messageElement.textContent = 'Silakan Generate API Key terlebih dahulu.';
        return;
    }

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            messageElement.style.color = 'green';
            messageElement.textContent = '🎉 Pendaftaran Berhasil! Key Anda telah tersimpan.';
            registrationForm.reset(); // Kosongkan formulir
            saveDataBtn.disabled = true;
        } else {
            messageElement.style.color = 'red';
            messageElement.textContent = `❌ Pendaftaran Gagal: ${data.message || 'Terjadi masalah pada server.'}`;
        }
    } catch (error) {
        console.error('Error:', error);
        messageElement.style.color = 'red';
        messageElement.textContent = '❌ Terjadi error pada koneksi server.';
    }
});