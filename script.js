function clearAnimation(){

document.getElementById("animation").innerHTML = "";

}

function createParticles(symbol, className, amount){

let container = document.getElementById("animation");

for(let i=0;i<amount;i++){

let particle = document.createElement("div");

particle.innerHTML = symbol;

particle.className = className;

particle.style.left = Math.random()*100+"vw";

particle.style.animationDuration = (3 + Math.random()*5) + "s";

container.appendChild(particle);

}

}

function checkSeason(){

let month = document.getElementById("monthInput").value.toLowerCase();

let result = document.getElementById("result");

let body = document.getElementById("body");

clearAnimation();


// AUTUMN

if(month==="september" || month==="october" || month==="november"){

result.innerHTML="🍂 Season: Autumn";

body.style.backgroundImage =
"url('https://images.unsplash.com/photo-1507371341162-763b5e419408?q=80&w=2000')";

createParticles("🍂","leaf",40);

}


// WINTER

else if(month==="december" || month==="january" || month==="february"){

result.innerHTML="❄ Season: Winter";

body.style.backgroundImage =
"url('https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=2000')";

createParticles("❄","snow",60);

}


// SPRING

else if(month==="march" || month==="april" || month==="may"){

result.innerHTML="🌸 Season: Spring";

body.style.backgroundImage =
"url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=2000')";

createParticles("🌸","petal",40);

}


// SUMMER

else if(month==="june" || month==="july" || month==="august"){

result.innerHTML="🌞 Season: Summer";

body.style.backgroundImage =
"url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000')";

let sun=document.createElement("div");

sun.innerHTML="☀️";

sun.className="sun";

document.getElementById("animation").appendChild(sun);

}

else{

result.innerHTML="⚠ Enter a valid month";

}

}