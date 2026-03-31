let score = 0;
let timer = 60;
let randomNum;
let sint;
let rn = Math.floor(Math.random() * 10);
const pbtm=document.querySelector("#pbtm")
const bubble=document.querySelector(".bubble")
bubble.innerHTML=rn
 const btmboxArea=pbtm.clientWidth*pbtm.clientHeight
 const bubbleArea=bubble.getBoundingClientRect().width*bubble.getBoundingClientRect().height
 const totalBubble=Math.floor(btmboxArea/bubbleArea)


document.querySelector("#score").textContent = score;
document.querySelector("#timer").textContent = timer;
function gameover() {
    pbtm.innerHTML = `<div class="gameover">
                    <h1>Game Over</h1>
                    <button onclick="location.reload()">Restart</button>
                     
                </div> `;
    document.querySelector("#ptop").innerHTML = ""
    document.querySelector("#ptop").innerHTML = `<h2  id="finalscore"> Your Score :${score}</h2>`
}
function makeBubble() {

    let cluster = "";
    for (let i = 0; i <totalBubble; i++) {
        let rn = Math.floor(Math.random() * 10);
        cluster += `<div class="bubble">${rn}</div>`;
    }
     pbtm.innerHTML = cluster;
}

function runTimer() {
    let sint = setInterval(() => {
        if (timer > 0) {
            timer--;
            document.querySelector("#timer").textContent = timer;
        } else {
            clearInterval(sint);
            gameover()
        }
    }, 1000);
}

function scoreManage() {
    score += 5;
    document.querySelector("#score").textContent = score;
}

function hitting() {
    randomNum = Math.floor(Math.random() * 10);
    document.querySelector("#hit").textContent = randomNum;
}

function bubbleHit() {
    let timerStarted = false
     pbtm.addEventListener("click", function (dets) {
        let clicknum = Number(dets.target.textContent);

        if (clicknum === randomNum) {
            if (!timerStarted) {
                runTimer();   // first click par timer start
                timerStarted = true;
            }
            scoreManage();
            makeBubble();
            hitting();
        }
        else {
            timer = 0
            gameover()
        }
    });
}
makeBubble();
hitting();
bubbleHit();