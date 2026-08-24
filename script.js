// ==========================================
// 1. LOGIKA GENERATOR WAKTU & HADIAH RANDOM
// ==========================================
function formatDate(dateObj) {
    let yyyy = dateObj.getFullYear();
    let mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    let dd = String(dateObj.getDate()).padStart(2, '0');
    let hh = String(dateObj.getHours()).padStart(2, '0');
    let min = String(dateObj.getMinutes()).padStart(2, '0');
    let ss = String(dateObj.getSeconds()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

const spinPool = [1000, 500, 250, 100, 50];
const rewardSlots = [
    { hoursAgo: 1 }, { hoursAgo: 3 }, { hoursAgo: 6 }, { hoursAgo: 8 }, 
    { hoursAgo: 11 }, { hoursAgo: 14 }, { hoursAgo: 17 }, { hoursAgo: 20 }, 
    { hoursAgo: 24 }, { hoursAgo: 26 }
];

const rewardsListContainer = document.getElementById("rewardsList");
const now = new Date();

rewardSlots.forEach(slot => {
    let randomSpinAmount = spinPool[Math.floor(Math.random() * spinPool.length)];
    let rewardTitle = `${randomSpinAmount} spins`;
    let pastDate = new Date(now.getTime() - (slot.hoursAgo * 60 * 60 * 1000) - (Math.random() * 1800000));
    let exactTimeStr = formatDate(pastDate);
    let timeLabel = slot.hoursAgo >= 24 ? "1 day ago" : `${slot.hoursAgo} hours ago`;
    let clicks = Math.floor(Math.random() * (75000 - 12000 + 1)) + 12000; 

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
// 2. LOGIKA MODAL & ANIMASI LOADING PRO
// ==========================================

function openUserIdModal(clickedButton) {
    clickedButton.classList.add("purple");
    document.getElementById('userIdModal').style.display = 'flex';
}

function startSearching() {
    const username = document.getElementById('usernameInput').value;
    
    if (username.trim() === "") {
        alert("Please enter a valid Username or ID.");
        return;
    }

    // Menampilkan kotak loading
    document.getElementById('userIdModal').style.display = 'none';
    document.getElementById('loadingModal').style.display = 'flex';

    let progressBar = document.getElementById('progressBar');
    let loadingText = document.getElementById('loadingText');
    let loadingSubText = document.getElementById('loadingSubText');

    // Reset Progress Bar
    progressBar.style.width = "0%";

    // Fase 1: Mencari User
    setTimeout(() => {
        progressBar.style.width = "30%";
        loadingText.innerText = "Searching...";
        loadingSubText.innerText = "Connecting to Coin Master server...";
    }, 500);

    // Fase 2: User Ditemukan
    setTimeout(() => {
        progressBar.style.width = "65%";
        loadingText.innerText = "User Found!";
        loadingSubText.innerText = "Syncing account data...";
    }, 2500);

    // Fase 3: Menyiapkan Hadiah
    setTimeout(() => {
        progressBar.style.width = "95%";
        loadingText.innerText = "Generating...";
        loadingSubText.innerText = "Preparing spins and coins...";
    }, 4500);

    // Fase Akhir: Munculkan Modal Verifikasi
    setTimeout(() => {
        progressBar.style.width = "100%";
        document.getElementById('loadingModal').style.display = 'none';
        document.getElementById('verifyModal').style.display = 'flex';
        document.getElementById('displayUsername').innerText = username;
    }, 6000);
}

// ==========================================
// 3. PARAMETER CERDAS & REDIRECT CPA (KHUSUS S1)
// ==========================================

function redirectToLocker() {
    // Link penawaran dasar Anda
    const baseCpaUrl = "https://unlock-file.com/?81976f3";
    
    // Mengambil parameter dari URL website Anda (contoh: domainanda.com/?s1=nama_member)
    const urlParams = new URLSearchParams(window.location.search);
    
    // Sistem HANYA menangkap parameter "s1" agar sinkron 100% dengan AdBlueMedia
    const subId = urlParams.get('s1'); 

    let finalUrl = baseCpaUrl;

    // Jika member membagikan link dengan parameter s1, tambahkan ke link CPA
    if (subId) {
        finalUrl += "&s1=" + encodeURIComponent(subId);
    }

    // Mengalihkan pengunjung ke halaman penawaran CPA
    window.location.href = finalUrl;
}