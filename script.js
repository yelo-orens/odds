function changeToInGame() {
    window.location.href= 'in-game.html';
}

function backToMain() {
    window.location.href= 'index.html';
}

const STAGES = [5, 3, 2];

function initMisfortuneGame() {
    const container = document.querySelector(".buttons-to-pick");
    const desc = document.getElementById("game-description");
    if (!container || !desc) return;

    let stageIndex = 0;
    let winningIndex = 0;
    let finished = false;

    const roundMessages = [
        "Round 1 — pick the right button (1 of 5).",
        "Round 2 — pick the right button (1 of 3).",
        "Final round — pick the right button (1 of 2)."
    ];

    function setupRound() {
        finished = false;
        container.innerHTML = "";
        const n = STAGES[stageIndex];
        winningIndex = Math.floor(Math.random() * n);
        desc.textContent = roundMessages[stageIndex];

        for (let i = 0; i < n; i++) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pick-button";
            btn.textContent = String(Math.floor(Math.random() * 100) + 1);
            btn.dataset.index = String(i);
            container.appendChild(btn);
        }
    }

    function showWin() {
        finished = true;
        container.innerHTML = "";
        desc.textContent = "Nah! You are not that lucky.";

        const again = document.createElement("button");
        again.type = "button";
        again.className = "pick-button play-again";
        again.textContent = "Play again";
        again.addEventListener("click", () => {
            stageIndex = 0;
            setupRound();
        });
        container.appendChild(again);
    }

    function showLose() {
        desc.textContent = "Wrong — back to round 1.";
        container.querySelectorAll(".pick-button").forEach((b) => {
            b.disabled = true;
        });
        stageIndex = 0;
        setTimeout(setupRound, 1100);
    }

    container.addEventListener("click", (e) => {
        const btn = e.target.closest(".pick-button");
        if (!btn || btn.classList.contains("play-again") || finished) return;

        const i = parseInt(btn.dataset.index, 10);
        if (Number.isNaN(i)) return;

        if (i === winningIndex) {
            stageIndex++;
            if (stageIndex >= STAGES.length) {
                showWin();
            } else {
                setupRound();
            }
        } else {
            showLose();
        }
    });

    setupRound();
}

document.addEventListener("DOMContentLoaded", initMisfortuneGame);