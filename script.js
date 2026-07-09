// Surprise Button
const btn = document.getElementById("surpriseBtn");
const text = document.getElementById("surpriseText");

btn.addEventListener("click", () => {

    text.style.display = "block";

    text.innerHTML =
    "❤️ Happy Birthday My Love ❤️<br><br>May all your dreams come true. You deserve all the happiness in the world. 🎂✨";

    createConfetti();

});

// Floating Hearts
const hearts = document.querySelector(".hearts");

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="absolute";
    heart.style.left=Math.random()*100+"%";
    heart.style.top="100%";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    heart.style.opacity=Math.random();

    heart.style.animation=`rise ${5+Math.random()*5}s linear`;

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

}

setInterval(createHeart,400);

// Heart Animation
const style=document.createElement("style");

style.innerHTML=`

@keyframes rise{

0%{
transform:translateY(0);
opacity:1;
}

100%{
transform:translateY(-120vh);
opacity:0;
}

}

`;

document.head.appendChild(style);

// Confetti
function createConfetti(){

const colors=[
"#ff4d88",
"#ffd700",
"#87ceeb",
"#ffffff",
"#ff69b4"
];

for(let i=0;i<120;i++){

const confetti=document.createElement("div");

confetti.style.position="fixed";
confetti.style.left=Math.random()*100+"vw";
confetti.style.top="-20px";

confetti.style.width="10px";
confetti.style.height="10px";

confetti.style.background=
colors[Math.floor(Math.random()*colors.length)];

confetti.style.borderRadius="50%";

confetti.style.zIndex="9999";

confetti.style.transition="4s linear";

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.style.transform=
`translateY(${window.innerHeight+100}px)
rotate(720deg)`;

},50);

setTimeout(()=>{
confetti.remove();
},4500);

}

}