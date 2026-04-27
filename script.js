document.addEventListener("DOMContentLoaded", function() {
    

    const inputNama = document.getElementById("inputNama");
    const outputNama = document.getElementById("outputNama");
    const pesanDiv = document.getElementById("pesan");
    const btnSimpan = document.getElementById("btnSimpan");
    const btnTema = document.getElementById("btnTema");
    
    let currentNama = "";

    //Ngecek localstorage 
    const savedName = localStorage.getItem("studentName");
    if (savedName && savedName.trim() !== "") {
        currentNama = savedName;
        outputNama.innerText = currentNama;
        pesanDiv.innerHTML = ` Halo, ${currentNama}! Selamat datang kembali di Student Card.`;
        inputNama.value = currentNama;
    } else {
        outputNama.innerText = "-";
        pesanDiv.innerHTML = " Belum ada nama. Silakan masukkan nama kamu!";
    }

    //validasi save
    function simpanNama() {
        let namaBaru = inputNama.value.trim();
        
        if (namaBaru === "") {
            pesanDiv.innerHTML = " Nama tidak boleh kosong! Silakan isi nama terlebih dahulu.";
            outputNama.innerText = "-";
            return false;
        }
        
        if (namaBaru.length < 3) {
            pesanDiv.innerHTML = " Nama terlalu pendek (minimal 3 karakter).";
            return false;
        }
        
        currentNama = namaBaru;
        outputNama.innerText = currentNama;
        pesanDiv.innerHTML = ` Berhasil disimpan! Halo, ${currentNama}  Selamat bergabung di Student Card interaktif.`;
        localStorage.setItem("studentName", currentNama);
        return true;
    }
    
    btnSimpan.addEventListener("click", simpanNama);
    
    inputNama.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            simpanNama();
        }
    });

    const isDarkMode = localStorage.getItem("darkMode") === "true";
    if (isDarkMode) {
        document.body.classList.add("dark-mode");
    }
    
    btnTema.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        const darkModeActive = document.body.classList.contains("dark-mode");
        localStorage.setItem("darkMode", darkModeActive);
        
        if (darkModeActive) {
            pesanDiv.innerHTML = currentNama ? 
                ` Halo ${currentNama}, tema gelap aktif!` : 
                " Tema gelap aktif. Masukkan nama untuk memulai.";
        } else {
            pesanDiv.innerHTML = currentNama ? 
                ` Halo ${currentNama}, tema terang aktif!` : 
                " Tema terang aktif. Masukkan nama.";
        }
        
        setTimeout(() => {
            if (currentNama) {
                pesanDiv.innerHTML = ` Student Card - ${currentNama}`;
            } else {
                pesanDiv.innerHTML = " Masukkan nama untuk menyimpan ke Student Card.";
            }
        }, 2000);
    });
    
    if (currentNama) {
        setTimeout(() => {
            pesanDiv.innerHTML = ` Student Card - ${currentNama}`;
        }, 100);
    }
});

const btnPelajari = document.querySelector(".btn-pelajari");
if (btnPelajari) {
    btnPelajari.addEventListener("click", function() {
        window.location.href = "page2.html";
    });
}

const formAnggota = document.getElementById("formAnggota");
if (formAnggota) {
    formAnggota.addEventListener("submit", function(e) {
        
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const tglLahir = document.getElementById("tanggal-lahir").value;
        const jkLaki = document.getElementById("laki");
        const jkPerempuan = document.getElementById("perempuan");

        let jkTerpilih = "";
        if (jkLaki.checked) jkTerpilih = "Laki-laki";
        else if (jkPerempuan.checked) jkTerpilih = "Perempuan";

        // VALIDASI WAJIB
        if (!nama || !email || !tglLahir || !jkTerpilih) {
            alert("Harap lengkapi semua field!");
            return;
        }

        // VALIDASI EMAIL
        if (!email.includes("@") || !email.includes(".")) {
            alert("Email tidak valid!");
            return;
        }

        // ✔ kalau lolos semua → form lanjut ke PHP
    });
}

const btnJelajahi = document.querySelector(".btn-jelajah");
if (btnJelajahi) {
    btnJelajahi.addEventListener("click", function() {
        // Scroll ke section tiga pilar
        const pilarSection = document.getElementById("tiga-pilar");
        if (pilarSection) {
            pilarSection.scrollIntoView({ behavior: 'smooth' });
            
            // Tampilkan notifikasi singkat
            const namaStudent = localStorage.getItem("studentName");
            if (namaStudent) {
                console.log(`${namaStudent} menjelajahi tiga pilar teater`);
            }
        }
    });
}

const btnMasuk = document.querySelector(".header-kanan-button");
if (btnMasuk) {
    btnMasuk.addEventListener("click", function() {
        const namaStudent = localStorage.getItem("studentName");
        if (namaStudent) {
            alert(` Halo ${namaStudent}! Fitur login sedang dalam pengembangan. Silakan cek kembali nanti.`);
        } else {
            alert(" Silakan isi Student Card terlebih dahulu dengan nama kamu.");
            const studentCard = document.getElementById("studentCardArea");
            if (studentCard) {
                studentCard.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

document.querySelectorAll('.header-tengah a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId !== "#" && targetId !== "#blog") {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
