const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});


window.addEventListener("scroll",()=>{

document.querySelectorAll("section").forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-100){

section.style.opacity="1";
section.style.transform="translateY(0px)";

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(40px)";

section.style.transition=".8s";

});