
/* =================================
   1. DATA AWAL
================================= */

let followers = 125430;
const followerGoal = 126000;


/* =================================
   2. MENGAMBIL ELEMEN HTML
================================= */

const followerDisplay =
    document.getElementById("followerCount");

const goalDisplay =
    document.getElementById("goalText");

const progressFill =
    document.getElementById("progressFill");

const progressLabel =
    document.getElementById("progressLabel");


/* =================================
   3. MEMPERBARUI TAMPILAN
================================= */

function updateOverlay() {

    // Mengubah angka followers
    followerDisplay.textContent =
        followers.toLocaleString("id-ID");

    // Menampilkan target
    goalDisplay.textContent =
        followerGoal.toLocaleString("id-ID");

    // Menghitung persentase
    const percentage =
        Math.min((followers / followerGoal) * 100, 100);

    // Memperbarui progress bar
    progressFill.style.width =
        percentage + "%";

    // Menampilkan persentase
    progressLabel.textContent =
        Math.floor(percentage) + "% COMPLETED";
}


/* =================================
   4. MENAMBAHKAN FOLLOWERS
================================= */

function addFollower() {

    followers++;

    updateOverlay();
}


/* =================================
   5. MENGUBAH JUMLAH FOLLOWERS
================================= */

function setFollowers(newAmount) {

    followers = Math.max(0, Number(newAmount) || 0);

    updateOverlay();
}


/* =================================
   6. TAMPILAN AWAL
================================= */

updateOverlay();


/* =================================
   7. FUNGSI UNTUK TESTING
================================= */

// Bisa dipanggil melalui browser console
window.addFollower = addFollower;
window.setFollowers = setFollowers;
