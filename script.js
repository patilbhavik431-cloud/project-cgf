const affirmations = [

"You never have to earn my affection. ❤️",

"I genuinely like you exactly as you are.",

"I'm not secretly upset with you.",

"You don't have to overthink my messages.",

"You make my days brighter.",

"I love spending time with you.",

"You're enough, just by being you.",

"I'm proud of you every single day.",

"You deserve patience, kindness, and reassurance.",

"I'm here because I want to be here.",

"You are important to me.",

"You are deeply appreciated.",

"You make me smile more than you know.",

"I like you very, very much. ❤️"

];

const text = document.getElementById("affirmationText");

document.getElementById("button").addEventListener("click",()=>{

const random = affirmations[Math.floor(Math.random()*affirmations.length)];

text.style.opacity=0;

setTimeout(()=>{

text.innerText=random;

text.style.opacity=1;

},300);

});

const hearts = document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(16+Math.random()*18)+"px";

heart.style.animationDuration=(6+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,400);