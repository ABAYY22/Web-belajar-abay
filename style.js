/* Palet Warna Bersih dan Elegan */
:root {
    --bg-color: #f4f7f6;
    --text-color: #333;
    --primary: #2c3e50;
    --accent: #3498db;
    --card-bg: #ffffff;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    overflow-x: hidden;
}

/* Halaman Awal */
.hero {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(135deg, var(--bg-color) 0%, #e0eafc 100%);
}

.profile-pic {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--accent);
    margin-bottom: 20px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.education-level {
    font-weight: bold;
    color: var(--accent);
    margin-bottom: 10px;
}

.btn-mulai {
    padding: 12px 25px;
    background-color: var(--accent);
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 16px;
    transition: 0.3s;
    margin-top: 20px;
}

.btn-mulai:hover {
    background-color: #2980b9;
    transform: translateY(-2px);
}

/* Slide Pelajaran (Scroll Horizontal Rapi) */
.lessons-section {
    padding: 60px 20px;
    text-align: center;
}

.slider-container {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 20px;
    padding: 20px 0;
    scrollbar-width: none; /* Firefox */
}

.slider-container::-webkit-scrollbar {
    display: none; /* Chrome/Safari */
}

.slide-card {
    min-width: 300px;
    background: var(--card-bg);
    padding: 25px;
    border-radius: 15px;
    scroll-snap-align: center;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.btn-baca {
    display: inline-block;
    margin-top: 15px;
    color: var(--accent);
    text-decoration: none;
    font-weight: bold;
}

/* Form Kontak */
.contact-section {
    padding: 60px 20px;
    background-color: var(--primary);
    color: white;
    text-align: center;
}

.contact-form {
    max-width: 500px;
    margin: 20px auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.contact-form input, .contact-form textarea {
    padding: 15px;
    border-radius: 8px;
    border: none;
    font-size: 14px;
}

.btn-kirim {
    padding: 15px;
    background-color: var(--accent);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
}

footer {
    text-align: center;
    padding: 20px;
    background: #1a252f;
    color: #7f8c8d;
}

#secret-door {
    user-select: none; /* Mencegah teks terblokir saat diklik cepat */
}
