const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const pages = document.querySelectorAll(".page");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 0;
let isPlaying = false;

/* PLAYER */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const analyser = audioCtx.createAnalyser();
const source = audioCtx.createMediaElementSource(music);
source.connect(analyser);
analyser.connect(audioCtx.destination);

musicBtn.addEventListener("click", async () => {
  if (!isPlaying) {
    await audioCtx.resume();
    music.play();
    musicBtn.textContent = "⏸ Pausar";
  } else {
    music.pause();
    musicBtn.textContent = "🎧 Música";
  }
  isPlaying = !isPlaying;
});

/* FUNDO REAGINDO À MÚSICA */
function animateBackground() {
  let data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  let volume = data.reduce((a,b)=>a+b)/data.length;

  document.body.style.background =
    `radial-gradient(circle at center,
      #0b1a2f,
      #000814,
      rgba(76,201,240,${volume/4000}))`;

  requestAnimationFrame(animateBackground);
}
animateBackground();

/* CONSTELAÇÕES */
const canvas = document.getElementById("constellation");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 100; i++) {
  stars.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    vx:(Math.random()-0.5)*0.3,
    vy:(Math.random()-0.5)*0.3
  });
}

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  stars.forEach(s=>{
    s.x+=s.vx;
    s.y+=s.vy;
    ctx.fillStyle="#4cc9f0";
    ctx.fillRect(s.x,s.y,2,2);
  });

  for(let i=0;i<stars.length;i++){
    for(let j=i+1;j<stars.length;j++){
      let dx=stars[i].x-stars[j].x;
      let dy=stars[i].y-stars[j].y;
      let dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<120){
        ctx.strokeStyle="rgba(76,201,240,0.08)";
        ctx.beginPath();
        ctx.moveTo(stars[i].x,stars[i].y);
        ctx.lineTo(stars[j].x,stars[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
draw();

/* ESTRELAS CAINDO */
const starsContainer = document.querySelector(".stars");

function createStar(){
  const star=document.createElement("div");
  star.classList.add("star");
  star.style.left=Math.random()*100+"vw";
  star.style.animationDuration=(Math.random()*3+2)+"s";
  starsContainer.appendChild(star);
  setTimeout(()=>star.remove(),5000);
}
setInterval(createStar,200);

/* LIVRO */
function showPage(index){
  pages.forEach(p=>p.classList.remove("active"));
  pages[index].classList.add("active");
}
showPage(currentPage);

nextBtn.addEventListener("click",()=>{
  if(currentPage<pages.length-1){
    currentPage++;
    showPage(currentPage);
  }
});
prevBtn.addEventListener("click",()=>{
  if(currentPage>0){
    currentPage--;
    showPage(currentPage);
  }
});

/* SWIPE MOBILE */
let startX=0;
document.querySelector(".book").addEventListener("touchstart",e=>{
  startX=e.touches[0].clientX;
});
document.querySelector(".book").addEventListener("touchend",e=>{
  let endX=e.changedTouches[0].clientX;
  if(startX-endX>50 && currentPage<pages.length-1) currentPage++;
  if(endX-startX>50 && currentPage>0) currentPage--;
  showPage(currentPage);
});

/* RECADO EM TEMPO REAL */
const timeTitle=document.getElementById("timeTitle");
const timeText=document.getElementById("timeText");

function updateMessage(){
  const h=new Date().getHours();
  let msg="";

  if(h<12){
    msg="Bom dia, Senhorita Suprema Mel. O universo acordou e pediu licença para existir ao seu lado.";
  }else if(h<18){
    msg="Boa tarde, Madame das Constelações. Até os planetas ajustam órbita quando você sorri.";
  }else if(h<23){
    msg="Boa noite, minha Imperatriz Galáctica. As estrelas diminuíram o brilho em respeito.";
  }else{
    msg="Madrugada, ó Governadora do Vácuo Cósmico. O universo sussurra apenas seu nome.";
  }

  timeTitle.textContent="💌 Recado do Universo";
  timeText.textContent=msg;
}
updateMessage();
setInterval(updateMessage,60000);
