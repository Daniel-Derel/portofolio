
// =================================
// 1. WELCOME ANIMATION
// =================================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("welcome").classList.add("hide");
    }, 1500);
});


// =================================
// 2. CUSTOM CURSOR
// =================================

const cursor = document.getElementById("cursor");

if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });
}


// =================================
// 3. MOBILE MENU
// =================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// =================================
// 4. DIGITAL CLOCK
// =================================

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("id-ID", {
            hour12: false
        });

    document.getElementById("date").textContent =
        now.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);


// =================================
// 5. MINI QUIZ
// =================================

const quizData = [
    {
        question: "Apa bidang yang saya minati?",
        answers: ["Teknologi", "Olahraga", "Memasak"],
        correct: "Teknologi"
    },
    {
        question: "Apa jurusan yang saya pelajari?",
        answers: ["DKV", "TKJ", "Akuntansi"],
        correct: "TKJ"
    },
    {
        question: "Apa yang sedang saya kembangkan?",
        answers: ["Website", "Kendaraan", "Alat musik"],
        correct: "Website"
    }
];

let currentQuestion = 0;
let quizScore = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("quizResult");
const nextBtn = document.getElementById("nextQuestion");

function showQuestion() {
    const data = quizData[currentQuestion];

    questionEl.textContent = data.question;
    answersEl.innerHTML = "";
    resultEl.textContent = "Pilih jawabanmu!";
    nextBtn.hidden = true;

    data.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        button.addEventListener("click", () => {
            checkAnswer(answer);
        });

        answersEl.appendChild(button);
    });
}

function checkAnswer(answer) {
    const correct = quizData[currentQuestion].correct;

    if (answer === correct) {
        resultEl.textContent = "✓ Jawaban kamu benar!";
        quizScore++;
    } else {
        resultEl.textContent = "Belum tepat! Jawaban: " + correct;
    }

    document.querySelectorAll(".answer").forEach(button => {
        button.disabled = true;
    });

    nextBtn.hidden = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        questionEl.textContent = "Quiz Completed!";
        answersEl.innerHTML = "";
        resultEl.textContent =
            "Skor kamu: " + quizScore + " dari " + quizData.length;

        nextBtn.textContent = "Play Again";
        nextBtn.hidden = false;

        nextBtn.onclick = () => {
            currentQuestion = 0;
            quizScore = 0;
            nextBtn.textContent = "Next Question →";
            nextBtn.onclick = null;
            showQuestion();
        };
    }
});

showQuestion();


// =================================
// 6. MUSIC PLAYER
// =================================

const audio = document.getElementById("audio");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");

musicBtn.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
            musicBtn.textContent = "Ⅱ Pause Music";
            musicStatus.textContent = "Music is playing.";
        } catch {
            musicStatus.textContent =
                "Tambahkan file musik ke folder assets.";
        }
    } else {
        audio.pause();
        musicBtn.textContent = "▶ Play Music";
        musicStatus.textContent = "Music is currently paused.";
    }
});

audio.addEventListener("ended", () => {
    musicBtn.textContent = "▶ Play Music";
    musicStatus.textContent = "Music has ended.";
});


// =================================
// 7. VISITOR COUNTER
// =================================

// Menghitung jumlah kunjungan pada browser ini.
// Bukan jumlah pengunjung seluruh website.

let visits = Number(localStorage.getItem("portfolioVisits") || 0);

visits++;

localStorage.setItem("portfolioVisits", visits);

document.getElementById("visitorCount").textContent =
    visits.toLocaleString("id-ID");


// =================================
// 8. CHATBOT SEDERHANA
// =================================

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatToggle.addEventListener("click", () => {
    chatBox.classList.toggle("active");
});

chatClose.addEventListener("click", () => {
    chatBox.classList.remove("active");
});

function addMessage(message, type) {
    const element = document.createElement("p");

    element.className =
        type === "user" ? "user-message" : "bot-message";

    element.textContent = message;

    chatMessages.appendChild(element);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function chatbotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("siapa") || text.includes("nama")) {
        return "Nama pemilik website ini adalah Daniel.";
    }

    if (text.includes("hobi")) {
        return "Daniel memiliki ketertarikan pada teknologi dan komputer.";
    }

    if (text.includes("skill") || text.includes("kemampuan")) {
        return "Beberapa bidang yang dipelajari adalah HTML, CSS, JavaScript dan networking.";
    }

    if (text.includes("jurusan") || text.includes("sekolah")) {
        return "Daniel mempelajari bidang Teknik Komputer dan Jaringan (TKJ).";
    }

    if (text.includes("project") || text.includes("proyek")) {
        return "Kamu bisa melihat proyek Daniel pada bagian My Projects.";
    }

    if (text.includes("halo") || text.includes("hai")) {
        return "Halo! Senang bertemu denganmu. Ada yang ingin kamu ketahui?";
    }

    if (text.includes("terima kasih")) {
        return "Sama-sama! Terima kasih sudah mengunjungi website ini.";
    }

    return "Maaf, saya belum memahami pertanyaan itu. Coba tanyakan tentang nama, hobi, skill, jurusan, atau proyek Daniel.";
}

chatForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    const reply = chatbotReply(message);

    setTimeout(() => {
        addMessage(reply, "bot");
    }, 400);

    chatInput.value = "";
});

// PROJECT DATA

const projectData = {
    portfolio: {
        number: "PROJECT 01",
        title: "Personal Portfolio",
        description: "A personal website built using HTML, CSS and JavaScript.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "image/project-portfolio.png"
    },

    network: {
        number: "PROJECT 02",
        title: "Network Architecture",
        description: "Computer network design and security architecture.",
        tech: ["Networking", "MikroTik", "Cisco"],
        image: "image/project-network.png"
    },

    webdev: {
        number: "PROJECT 03",
        title: "Web Development",
        description: "Creative experiments in website development.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "image/project-webdev.png"
    }
};

// PROJECT MODAL ELEMENTS

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalNumber = document.getElementById("modalNumber");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalimage = document.getElementById("modalimage");

// OPEN PROJECT MODAL

function openProject(projectId) {

    const project = projectData[projectId];

    if (!project) return;

    modalNumber.textContent = project.number;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalimage.src = project.image;
    modalimage.alt = project.title + " preview";

    modalTech.innerHTML = "";

    project.tech.forEach(function(technology) {

        const techItem = document.createElement("span");

        techItem.textContent = technology;

        modalTech.appendChild(techItem);

    });

    projectModal.classList.add("active");
}

// PROJECT CARD CLICK

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const projectId = card.dataset.project;

        openProject(projectId);

    });

});

// CLOSE PROJECT MODAL

modalClose.addEventListener("click", function() {

    projectModal.classList.remove("active");

});

// CLOSE MODAL WHEN CLICKING OUTSIDE

projectModal.addEventListener("click", function(event) {

    if (event.target === projectModal) {

        projectModal.classList.remove("active");

    }

});


// SCROLL REVEAL
const revealElements = document.querySelectorAll(
    '.reveal'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
