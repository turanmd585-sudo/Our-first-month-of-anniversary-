// PASSWORD
function checkPassword(){
let password = document.getElementById("passwordInput").value;

if(password === "cute beba"){  // 🔥 CHANGE THIS
document.getElementById("passwordBox").style.display="none";
document.getElementById("mainContent").style.display="block";
startEffects();
}
else{
alert("Wrong Password 😢");
}
}

// SECRET MESSAGE
function showSecret(){
document.getElementById("secret").classList.remove("hidden");
}

// COUNTDOWN
function updateCountdown(){
let startDate = new Date("2026-02-03"); // 🔥 CHANGE DATE
let now = new Date();
let diff = Math.floor((now-startDate)/(1000*60*60*24));

document.getElementById("countdown").innerHTML =
"Together for "+diff+" Days ❤️";
}
updateCountdown();


// LOVE LETTER TYPING
let text = "My love, every moment with you feels magical. I promise to protect and cherish our bond forever ❤️";
let i = 0;

function typeWriter(){
if(i < text.length){
document.getElementById("typingText").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter,50);
}
}


// SLIDESHOW
let images = ["photo1.jpg","photo2.jpg","photo3.jpg"];
let index = 0;

function changeSlide(){
document.getElementById("slideImage").src = images[index];
index = (index+1) % images.length;
}

setInterval(changeSlide,3000);


// HEART CLICK EFFECT
document.addEventListener("click",function(e){

let heart = document.createElement("div");
heart.classList.add("heart");
heart.style.left = e.clientX+"px";
heart.style.top = e.clientY+"px";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{heart.remove()},5000);
});


// START EFFECTS AFTER PASSWORD
function startEffects(){
typeWriter();

for(let i=0;i<20;i++){
let heart = document.createElement("div");
heart.classList.add("heart");
heart.style.left = Math.random()*100+"vw";
heart.style.animationDuration = (3+Math.random()*5)+"s";
document.querySelector(".hearts").appendChild(heart);
}
}