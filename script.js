// =======================
// GLOBAL
// =======================

let gameActive = false;
let score = 0;
let gameInterval;
let endingConfetti;


// =======================
// 🎬 SLIDE SYSTEM
// =======================

let slides = document.querySelectorAll(".slide");
let currentSlide = 0;



function showSlide(index){

  slides.forEach((slide,i)=>{

    slide.classList.remove("active");

    if(i === index){

      slide.classList.add("active");

    }


    
  });


  currentSlide = index;


  updateCharacter();
  updateNav();



  // 🎉 CONFETTI ENDING

  if(index === slides.length - 1){


    confettiEffect();


    clearInterval(endingConfetti);


    endingConfetti = setInterval(()=>{

      confettiEffect();

    },3000);


  }

  else{


    clearInterval(endingConfetti);


  }


}


function nextSlide(){

    if(currentSlide >= slides.length-1) return;

    const char = document.getElementById("character");

    char.classList.remove("idle","dance");
    char.classList.add("walk","pos-right");

    pixelTransition(() => {

        showSlide(currentSlide + 1);

        updateCharacter();

    });

}


function prevSlide(){

    if(currentSlide <= 0) return;

    const char = document.getElementById("character");

    char.classList.remove("idle","dance");
    char.classList.add("walk","pos-left");

    pixelTransition(() => {

        showSlide(currentSlide - 1);

        updateCharacter();

    });

}

function updateNav(){

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const musicBtn = document.querySelector(".music-btn");

if(!prevBtn || !nextBtn) return;

// Slide pertama
if(currentSlide === 0){
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";

    if(musicBtn){
        musicBtn.style.display = "none";
    }
}
else{
    prevBtn.style.display = "block";
    nextBtn.style.display = "block";

    if(musicBtn){
        musicBtn.style.display = "block";
    }
}

// Slide terakhir
if(currentSlide === slides.length - 1){
    nextBtn.style.display = "none";
}

}



// =======================
// 🎵 MUSIC
// =======================


let music = document.getElementById("bgMusic");



function toggleMusic(){

  if(music.paused){

    music.play();

  }

  else{

    music.pause();

  }

}





// =======================
// 🧠 QUIZ
// =======================
function checkAnswer(btn, correct){

    const result = document.getElementById("quizResult");

    document.querySelectorAll(".quiz button").forEach(b=>{
        b.classList.remove("correct","wrong");
    });

 if(correct){

    btn.classList.add("correct");

    result.innerHTML = 
    "🎉 Betul! Kita pertama kali kenal di <b>sekolah</b> 🏫";


    confettiEffect();


    setTimeout(()=>{

        showSchoolScene();

    },1000);


}else{

        btn.classList.add("wrong");

        result.innerHTML = "❌ Hehe... bukan itu 😆 Coba lagi ya!";

    }

}








// =======================
// 💌 LETTER + EASTER EGG
// =======================



function openLetter(){

  let box = document.getElementById("letterBox");


  box.classList.toggle("hidden");


}





// klik 2x surat

function openGame(){


  let game = document.getElementById("game");


  game.classList.remove("hidden");


  game.style.display="flex";


  startGame();


}









// =======================
// 🎤 VOICE
// =======================


function playVoice(){


let voice = document.getElementById("voice");


voice.play();


}








// =======================
// 🎮 LOVE CATCH GAME
// =======================

let playerX = 150;
let targetScore = 20;

function startGame(){

    gameActive = true;
    score = 0;

    document.getElementById("score").innerText = score;

    const game = document.getElementById("game");

    game.classList.remove("hidden");
    game.style.display = "flex";

    const area = document.getElementById("gameArea");

 area.innerHTML = `
<div id="player">
    🧑‍💼
</div>

<button id="closeGame" onclick="closeGame()">✕</button>
`;
    playerX = 150;

    document.getElementById("player").style.left = playerX + "px";

    document.getElementById("finishGame").style.display = "none";

    clearInterval(gameInterval);

    gameInterval = setInterval(spawnLove,700);

}

function closeGame(){

    gameActive = false;

    clearInterval(gameInterval);


    document.getElementById("game").style.display="none";


}

// =======================
// PLAYER CONTROL
// =======================

let moveLeft=false;
let moveRight=false;


document.addEventListener("keydown",(e)=>{

if(e.key==="ArrowLeft"){
moveLeft=true;
}


if(e.key==="ArrowRight"){
moveRight=true;
}


});


// =======================
// 🖱️ TOUCH / MOUSE MOVE
// =======================

const gameArea = document.getElementById("gameArea");


function moveCharacterTo(x){

    if(!gameActive) return;


    const player = document.getElementById("player");


    // posisi target
    playerX = x - 25;


    // batas kiri kanan
    if(playerX < 0){
        playerX = 0;
    }


    if(playerX > 280){
        playerX = 280;
    }


    player.style.left = playerX + "px";

}



// klik mouse
document.addEventListener("click",function(e){

    if(!gameActive) return;


    let area = gameArea.getBoundingClientRect();


    let clickX = e.clientX - area.left;


    moveCharacterTo(clickX);

});



// layar HP
document.addEventListener("touchstart",function(e){

    if(!gameActive) return;


    let area = gameArea.getBoundingClientRect();


    let touchX = e.touches[0].clientX - area.left;


    moveCharacterTo(touchX);


});


function movePlayer(){

if(!gameActive) return;


let player=document.getElementById("player");


if(moveLeft){

playerX -= 6;

}


if(moveRight){

playerX += 6;

}



if(playerX < 0)
playerX=0;


if(playerX > 270)
playerX=270;



player.style.left=playerX+"px";


requestAnimationFrame(movePlayer);

}


movePlayer();

// =======================
// ❤️ LOVE SPAWN SYSTEM
// =======================

function spawnLove(){

    if(!gameActive) return;

    const area = document.getElementById("gameArea");

    let love = document.createElement("div");

    love.className = "love";
    love.innerHTML = "❤️";

    love.style.left = Math.random() * 280 + "px";
    love.style.top = "0px";

    area.appendChild(love);


    let loveY = 0;


    let fall = setInterval(()=>{


        if(!gameActive){
            clearInterval(fall);
            return;
        }


        loveY += 4;

        love.style.top = loveY + "px";



        // cek kena player

        let player = document.getElementById("player");


        if(checkCollision(player,love)){


            score++;

            document.getElementById("score").innerText = score;


            love.remove();

            clearInterval(fall);



            // menang

            if(score >= targetScore){

                finishLoveGame();

            }


        }



        // love jatuh keluar

        if(loveY > 380){

            love.remove();

            clearInterval(fall);

        }


    },30);

}




// =======================
// COLLISION
// =======================

function checkCollision(a,b){

    let A = a.getBoundingClientRect();

    let B = b.getBoundingClientRect();


    return !(
        A.right < B.left ||
        A.left > B.right ||
        A.bottom < B.top ||
        A.top > B.bottom
    );

}



// =======================
// PLAYER MOVE
// =======================

document.addEventListener("keydown",(e)=>{


    if(!gameActive) return;


    let player=document.getElementById("player");


    if(e.key==="ArrowLeft"){

        playerX -= 25;

    }


    if(e.key==="ArrowRight"){

        playerX += 25;

    }



    // batas area

    if(playerX < 0){

        playerX = 0;

    }


    if(playerX > 280){

        playerX = 280;

    }


    player.style.left = playerX+"px";


});




// =======================
// FINISH GAME
// =======================

function finishLoveGame(){


    gameActive=false;


    clearInterval(gameInterval);


    document.getElementById("finishGame").style.display="block";


    document.getElementById("finishGame").innerHTML=`

    🎉 BERHASIL! 🎉 <br>

    Kamu menangkap ${score} ❤️

    `;


    confettiEffect();

}





// =======================
// 🎉 CONFETTI
// =======================



function confettiEffect(){



confetti({

  particleCount:150,

  spread:80,

  origin:{y:0.6}

});



confetti({

  particleCount:100,

  angle:60,

  spread:70,

  origin:{x:0}

});



confetti({

  particleCount:100,

  angle:120,

  spread:70,

  origin:{x:1}

});


}

function flowerConfetti(){

    confetti({
        particleCount: 80,
        spread: 120,
        startVelocity: 20,
        origin: { y: 0 },

        shapes: ["circle"],

        colors: [
            "#ffb7d5",
            "#ffc0cb",
            "#ffd6e8",
            "#ffe4f2",
            "#ffffff"
        ]
    });

}

function pixelTransition(next){

    const container=document.getElementById("pixelTransition");

    container.innerHTML="";

    let pixels=[];

    for(let i=0;i<240;i++){

        let p=document.createElement("div");

        p.className="pixel";

        container.appendChild(p);

        pixels.push(p);

    }

    pixels.sort(()=>Math.random()-0.5);

    pixels.forEach((p,i)=>{

        setTimeout(()=>{

            p.classList.add("show");

        },i*4);

    });

    setTimeout(()=>{

        next();

    },1000);

    setTimeout(()=>{

        pixels.forEach((p,i)=>{

            setTimeout(()=>{

                p.classList.remove("show");

                p.classList.add("hide");

            },i*3);

        });

    },1100);

}









// =======================
// 🕺 CHARACTER SYSTEM
// =======================



function updateCharacter(){

    if(gameActive) return;

    const char = document.getElementById("character");

    char.className = "character";

    switch(currentSlide){

        case 0:
            char.classList.add("idle","pos-left");
            break;

        case 1:
            char.classList.add("walk","pos-center");
            break;

        case 2:
            char.classList.add("walk","pos-right");
            break;

        case 3:
            char.classList.add("walk","pos-left");
            break;

        case 4:
            char.classList.add("walk","pos-center");
            break;

        case 5:
            char.classList.add("walk","pos-right");
            break;

        case 6:
            char.classList.add("walk","pos-center");
            break;

        default:
            char.classList.add("dance","pos-center");

    }

}







// =======================
// INIT
// =======================


updateNav();

updateCharacter();

function birthdayCelebration(){

    const overlay=document.getElementById("birthdayOverlay");

    overlay.classList.remove("hidden");

    overlay.style.display="flex";

    confettiEffect();

    endingConfetti=setInterval(()=>{

        confettiEffect();

    },1500);

}

function closeBirthday(){

    clearInterval(endingConfetti);

    document.getElementById("birthdayOverlay").style.display="none";

    showSlide(currentSlide+1);

}

function startBirthdayCutscene(){

    const scene = document.getElementById("birthdayScene");
    const cake = document.getElementById("cake");
    const c1 = document.querySelector(".c1");
    const c2 = document.querySelector(".c2");
    const c3 = document.querySelector(".c3");
    const text = document.getElementById("birthdayText");
    const btn = document.getElementById("continueBtn");

    // tampilkan scene
    scene.classList.remove("hidden");

    // RESET dulu
    cake.classList.remove("show");
    c1.classList.remove("show");
    c2.classList.remove("show");
    c3.classList.remove("show");
    text.style.opacity = 0;
    btn.style.opacity = 0;

    // animasi
    setTimeout(()=>cake.classList.add("show"),500);
    setTimeout(()=>c1.classList.add("show"),1800);
    setTimeout(()=>c2.classList.add("show"),2200);
    setTimeout(()=>c3.classList.add("show"),2600);

    setTimeout(()=>{
        text.style.opacity = 1;
        confettiEffect();
    },3500);

    setTimeout(()=>{
        btn.style.opacity = 1;
    },4500);
}
function closeBirthdayCutscene(){

    document.getElementById("birthdayScene").classList.add("hidden");

    // reset animasi
    document.getElementById("cake").classList.remove("show");
    document.querySelector(".c1").classList.remove("show");
    document.querySelector(".c2").classList.remove("show");
    document.querySelector(".c3").classList.remove("show");

    document.getElementById("birthdayText").style.opacity = 0;
    document.getElementById("continueBtn").style.opacity = 0;

    nextSlide();
}

function startFlashScene(){

    const scene = document.getElementById("flashScene");
    const flash = document.querySelector(".camera-flash");
    const polaroid = document.getElementById("polaroid");
    const btn = document.getElementById("flashNext");

    // tampilkan scene
    scene.classList.remove("hidden");

    // reset
    polaroid.classList.remove("show");
    flash.classList.remove("flash");
    btn.style.opacity = "0";

    // paksa browser membaca ulang style
    void polaroid.offsetWidth;
    void flash.offsetWidth;

    // mulai animasi
    flash.classList.add("flash");

    setTimeout(()=>{
        polaroid.classList.add("show");
    },300);

    setTimeout(()=>{
        btn.style.opacity = "1";
    },1400);

}
function closeFlashScene(){

    const scene = document.getElementById("flashScene");
    const polaroid = document.getElementById("polaroid");
    const flash = document.querySelector(".camera-flash");
    const btn = document.getElementById("flashNext");

    scene.classList.add("hidden");

    // reset
    polaroid.classList.remove("show");
    flash.classList.remove("flash");
    btn.style.opacity = "0";

    nextSlide();

}

function showSchoolScene(){

const scene=document.getElementById("schoolScene");


if(!scene){

    console.log("schoolScene tidak ditemukan");

    return;

}


scene.classList.remove("hidden");


setTimeout(()=>{

scene.classList.add("hidden");

},7000);


}
