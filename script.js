// ==========================================
// 1. PENGATURAN LINK CONTENT LOCKER ABM
// ==========================================
const baseLockerUrl = "https://unlock-content.net/?81976f3";

// ==========================================
// 2. LOGIKA GENERATOR WAKTU & HADIAH RANDOM
// ==========================================

// Fungsi untuk format tanggal menjadi YYYY-MM-DD HH:MM:SS
function formatDate(dateObj) {
    let yyyy = dateObj.getFullYear();
    let mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    let dd = String(dateObj.getDate()).padStart(2, '0');
    let hh = String(dateObj.getHours()).padStart(2, '0');
    let min = String(dateObj.getMinutes()).padStart(2, '0');
    let ss = String(dateObj.getSeconds()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

// Kumpulan nominal spin yang lebih besar (Format teks agar tanda koma tetap rapi)
const spinPool = ["50,000", "25,000", "15,000", "10,000"];

// Data slot waktu rilis hadiah (tersusun kronologis dari yang terbaru)
const rewardSlots = [
    { hoursAgo: 1 },
    { hoursAgo: 3 },
    { hoursAgo: 6 },
    { hoursAgo: 8 },
    { hoursAgo: 11 },
    { hoursAgo: 14 },
    { hoursAgo: 17 },
    { hoursAgo: 20 },
    { hoursAgo: 24 }, // 1 hari yang lalu
    { hoursAgo: 26 }
];

// Menghasilkan daftar ke dalam HTML secara dinamis dan acak
const rewardsListContainer = document.getElementById("rewardsList");
const now = new Date();

rewardSlots.forEach(slot => {
    // 1. Mengacak nominal spin dari kumpulan (spinPool) secara otomatis
    let randomSpinAmount = spinPool[Math.floor(Math.random() * spinPool.length)];
    let rewardTitle = `${randomSpinAmount} spins`;

    // 2. Hitung waktu mundur untuk setiap baris agar terlihat realistis
    let pastDate = new Date(now.getTime() - (slot.hoursAgo * 60 * 60 * 1000) - (Math.random() * 1800000));
    let exactTimeStr = formatDate(pastDate);
    
    // 3. Penamaan label teks waktu penunjuk harian
    let timeLabel = slot.hoursAgo >= 24 ? "1 day ago" : `${slot.hoursAgo} hours ago`;
    let clicks = Math.floor(Math.random() * (75000 - 12000 + 1)) + 12000; // Total klik acak

    // 4. Menyusun elemen HTML baris hadiah
    let rowHTML = `
        <div class="reward-row">
            <div class="reward-left">
                <img src="https://i.ibb.co/N2g0SX9B/75977-removebg-preview.png" alt="Spin" class="spin-icon">
            </div>
            <div class="reward-center">
                <div class="reward-title">${rewardTitle}</div>
                <div class="time-badge">${timeLabel}</div>
                <div class="exact-time">${exactTimeStr} &nbsp;&nbsp; ${clicks} Clicks</div>
            </div>
            <div class="reward-right">
                <button class="collect-btn" onclick="openUserIdModal(this)">Collect</button>
            </div>
        </div>
    `;
    rewardsListContainer.innerHTML += rowHTML;
});


// ==========================================
// 3. LOGIKA MODAL, WARNA TOMBOL & REDIRECT KE ABM
// ==========================================

// Fungsi membuka modal yang juga mengubah warna tombol menjadi ungu
function openUserIdModal(clickedButton) {
    // Menambahkan kelas warna ungu pada tombol yang sedang diklik pengunjung
    clickedButton.classList.add("purple");
    
    // Memunculkan jendela form pop-up bertema kayu terang
    document.getElementById('userIdModal').style.display = 'flex';
}

function startSearching() {
    const username = document.getElementById('usernameInput').value;
    if (username.trim() === "") {
        alert("Please enter a valid Username or ID.");
        return;
    }

    document.getElementById('userIdModal').style.display = 'none';
    document.getElementById('loadingModal').style.display = 'flex';

    // Efek simulasi pencarian ID akun selama beberapa detik
    setTimeout(() => {
        document.getElementById('loadingText').innerText = "Account Verified!";
    }, 2000);

    setTimeout(() => {
        document.getElementById('loadingModal').style.display = 'none';
        document.getElementById('verifyModal').style.display = 'flex';
        document.getElementById('displayUsername').innerText = username;
    }, 3500);
}

function redirectToLocker() {
    // Menangkap parameter pengenal member ("?m=heisenberg")
    const urlParams = new URLSearchParams(window.location.search);
    const memberName = urlParams.get('m'); 

    let finalUrl = baseLockerUrl;

    // Jika ada nama member di URL website Anda
    if (memberName) {
        // Cek otomatis: jika link ABM sudah ada tanda tanya (?), sambung pakai "&"
        // Jika belum ada tanda tanya, baru sambung pakai "?"
        if (finalUrl.includes('?')) {
            finalUrl = finalUrl + "&s1=" + encodeURIComponent(memberName);
        } else {
            finalUrl = finalUrl + "?s1=" + encodeURIComponent(memberName);
        }
    }

    // Alihkan pengunjung ke halaman Content Locker tanpa error
    window.location.href = finalUrl;
}
