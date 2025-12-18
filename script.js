document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
        const theme = localStorage.getItem("theme");
        if (theme === "dark") {
            document.body.classList.add("dark");
            toggle.textContent = "Light Mode";
        }
        toggle.onclick = function () {
            document.body.classList.toggle("dark");
            const isDark = document.body.classList.contains("dark");
            toggle.textContent = isDark ? "Light Mode" : "Dark Mode";
            localStorage.setItem("theme", isDark ? "dark" : "light");
        };
    }

    const quizQ = document.getElementById("quiz-question");
    const quizOpt = document.getElementById("quiz-options");
    const quizRes = document.getElementById("quiz-result");
    const nextBtn = document.getElementById("next-question");

    if (quizQ) {
        const questions = [
            { q: "What does HTML stand for?", o: ["HyperText Markup Language", "HighText Machine Language", "Hyper Tool Language"], a: 0 },
            { q: "Which language styles web pages?", o: ["HTML", "CSS", "JavaScript"], a: 1 },
            { q: "Which language adds interactivity?", o: ["HTML", "CSS", "JavaScript"], a: 2 }
        ];

        let i = 0, answered = false;

        function load() {
            answered = false;
            quizRes.textContent = "";
            quizQ.textContent = questions[i].q;
            quizOpt.innerHTML = "";

            questions[i].o.forEach((text, idx) => {
                const btn = document.createElement("button");
                btn.className = "btn-secondary";
                btn.textContent = text;
                btn.onclick = function () {
                    if (answered) return;
                    answered = true;
                    quizRes.textContent = idx === questions[i].a ? "Correct ✅" : "Incorrect ❌";
                    quizRes.style.color = idx === questions[i].a ? "green" : "red";
                };
                quizOpt.appendChild(btn);
            });
        }

        nextBtn.onclick = function () {
            i++;
            if (i < questions.length) load();
            else {
                quizQ.textContent = "Quiz Completed 🎉";
                quizOpt.innerHTML = "";
                quizRes.textContent = "";
                nextBtn.disabled = true;
            }
        };

        load();
    }

    const images = [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3",
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
        "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    ];

    let imgIndex = 0;
    const img = document.getElementById("carousel-image");

    if (img) {
        img.src = images[imgIndex];
        document.getElementById("prev-image").onclick = () => {
            imgIndex = (imgIndex - 1 + images.length) % images.length;
            img.src = images[imgIndex];
        };
        document.getElementById("next-image").onclick = () => {
            imgIndex = (imgIndex + 1) % images.length;
            img.src = images[imgIndex];
        };
    }

    const jokeBtn = document.getElementById("getJokeBtn");
    if (jokeBtn) {
        jokeBtn.onclick = function () {
            const output = document.getElementById("apiResult");
            output.textContent = "Loading...";
            fetch("https://official-joke-api.appspot.com/random_joke")
                .then(r => r.json())
                .then(d => output.textContent = d.setup + " — " + d.punchline)
                .catch(() => output.textContent = "Failed to fetch joke.");
        };
    }
});

function showInfo(type) {
    const box = document.getElementById("infoBox");

    const info = {
        html: `HTML is used to structure real-time applications such as login pages, dashboards, forms, and reports.`,
        css: `CSS is used to design responsive, professional user interfaces with themes, animations, and layouts.`,
        js: `JavaScript enables real-time behavior like validation, API calls, dynamic updates, and user interaction.`,
        projects: `Real-time mini projects include Quiz System, Task Manager, Weather App, Expense Tracker, Blog App, and E-Commerce UI.`
    };

    box.textContent = info[type];
}

function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    if (!input.value.trim()) return;

    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `<span>${input.value}</span><button>Delete</button>`;
    div.querySelector("button").onclick = () => div.remove();

    list.appendChild(div);
    input.value = "";
}
