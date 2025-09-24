
    const words = ["apple","banana","orange","grape","melon","car","house","river","music","game","code","javascript","school","starz","liberia","internet","coffee","pizza","friend","travel"];
    const game = document.getElementById("game");
    const input = document.getElementById("input");
    const scoreEl = document.getElementById("score");
    const missedEl = document.getElementById("missed");

    let score = 0;
    let missed = 0;
    let speed = 1.5;
    let activeWords = [];

    class FallingWord {
      constructor(text) {
        this.text = text;
        this.x = Math.random() * (window.innerWidth - 100);
        this.y = 0;
        this.el = document.createElement("div");
        this.el.classList.add("word");
        this.el.style.left = this.x + "px";
        this.el.textContent = this.text;
        game.appendChild(this.el);
        activeWords.push(this);
      }
      update() {
        this.y += speed;
        this.el.style.top = this.y + "px";
        if (this.y > window.innerHeight - 100) {
          this.remove();
          missed++;
          missedEl.textContent = missed;
          if (missed >= 5) {
            alert("Game Over! Your final score: " + score);
            window.location.reload();
          }
        }
      }
      remove() {
        game.removeChild(this.el);
        activeWords = activeWords.filter(w => w !== this);
      }
    }

    function spawnWord() {
      const word = new FallingWord(words[Math.floor(Math.random() * words.length)]);
    }

    function gameLoop() {
      activeWords.forEach(w => w.update());
      requestAnimationFrame(gameLoop);
    }

    input.addEventListener("input", () => {
      const val = input.value.trim();
      const match = activeWords.find(w => w.text === val);
      if (match) {
        score++;
        scoreEl.textContent = score;
        match.remove();
        input.value = "";
        if (score % 5 === 0) speed += 0.5; // increase difficulty
      }
    });

    setInterval(spawnWord, 2000);
    gameLoop();
