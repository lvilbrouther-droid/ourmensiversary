import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdsJjQIaLQBTr5IbYSdfhIF5gylrFbnNY",
  authDomain: "mensive-b8c23.firebaseapp.com",
  databaseURL: "https://mensive-b8c23-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "mensive-b8c23",
  storageBucket: "mensive-b8c23.firebasestorage.app",
  messagingSenderId: "926780168929",
  appId: "1:926780168929:web:273b546ee75a76b1e7f5a0"
};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

// ================= RESET SAAT REFRESH =================
window.onload = function () {
  window.scrollTo(0, 0);

  // langsung tampil slide opening
  goToSlide(1);
};

// ================= NAVIGASI SLIDE =================
function goToSlide(n) {

  // semua slide disembunyikan dulu
  document.getElementById("slide1").style.display = "none";
  document.getElementById("slide2").style.display = "none";
  document.getElementById("slide3").style.display = "none";
  document.getElementById("slide4").style.display = "none";
  document.getElementById("slide5").style.display = "none";
  document.getElementById("slide6").style.display = "none";

  document.getElementById("scrollWrapper").style.display = "none";

  // ================= SLIDE 2 + 4 =================
  if (n === 2) {

    document.getElementById("scrollWrapper").style.display = "block";

    document.getElementById("slide2").style.display = "block";
    document.getElementById("slide4").style.display = "block";

    document.body.style.overflowY = "auto";
  }

  // ================= SLIDE 3 =================
  else if (n === 3) {

    document.getElementById("slide3").style.display = "block";

    document.body.style.overflow = "hidden";
  }

  // ================= SLIDE 5 =================
  else if (n === 5) {

    document.getElementById("slide5").style.display = "block";

    document.body.style.overflowY = "auto";

  }

  // ================= SLIDE 6 =================
  else if (n === 6) {

    document.getElementById("slide6").style.display = "block";

    document.body.style.overflowY = "auto";
  }

  // ================= SLIDE 1 =================
  else {

    document.getElementById("slide1").style.display = "block";

    document.body.style.overflow = "hidden";
  }

  window.scrollTo(0, 0);
}

// ================= BUTTON JAR =================
function klikJar() {
  goToSlide(3);
}

// ================= BUTTON MAILBOX =================
function openLetter() {
  goToSlide(5);
}

// ================= SIMPAN LETTER =================
async function saveLetter() {

  const message = document.getElementById("letterMessage").value.trim();
  const name = document.getElementById("letterName").value.trim();

  if (!message || !name) {
    alert("Isi surat dan nama dulu ya 💖");
    return;
  }

  try {

    await push(ref(db, "letters"), {

    name: name,
    message: message,
    time: Date.now()

  });

  document.getElementById("letterMessage").value = "";
  document.getElementById("letterName").value = "";

  showSuccessPopup();

} catch (err) {

        alert("Gagal mengirim surat 😭");
        console.error(err);

    }

}

// ================= RENDER LETTER =================
let letters = [];

function renderLetters() {

  onValue(ref(db, "letters"), (snapshot) => {

    letters = [];

    const list = document.getElementById("lettersList");

    list.innerHTML = "";

    if (!snapshot.exists()) return;

    snapshot.forEach((child) => {

      letters.push(child.val());

    });

    letters.reverse();

    letters.forEach((letter, index) => {

      list.innerHTML += `

      <div class="letter-item" onclick="openPopup(${index})">

        <div class="letter-name">

          ${letter.name}

        </div>

        <img
          class="letter-envelope"
          src="assets/envelope.jpg"
        >

      </div>

      `;

    });

  });

}

// ================= OPEN POPUP =================
function openPopup(index) {

  document.getElementById("popupLetter").style.display = "flex";

  document.getElementById("popupName").innerText = letters[index].name;

  document.getElementById("popupMessage").innerText = letters[index].message;
}

// ================= CLOSE POPUP =================
function closePopup() {
  document.getElementById("popupLetter").style.display = "none";
}

renderLetters();

window.goToSlide = goToSlide;
window.klikJar = klikJar;
window.openLetter = openLetter;
window.saveLetter = saveLetter;
window.openPopup = openPopup;
window.closePopup = closePopup;

function showSuccessPopup(){

    document.getElementById("successPopup").style.display="flex";

}

document.getElementById("successBtn").onclick=function(){

    document.getElementById("successPopup").style.display="none";

    goToSlide(5);

}
