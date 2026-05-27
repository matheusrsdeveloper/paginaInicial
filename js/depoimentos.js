'use strict';

// NAVBAR
const nav = document.getElementById('nav');

if(nav){

    window.addEventListener('scroll', () => {

        if(window.scrollY > 40){

            nav.classList.add('scrolled');

        }else{

            nav.classList.remove('scrolled');

        }

    });

}


// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click", ()=>{

        navLinks.classList.toggle("active");

    });

}


/* =========================
WHATSAPP
========================= */

const WA_NUMBER='551142152163';

const WA_MSG=encodeURIComponent(
'Olá! Vi o site da ACAEPA e gostaria de saber mais sobre como apoiar.'
);

document.querySelectorAll('[data-wa]')
.forEach(el=>{

    el.href=`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

});


/* =========================
VOLTAR TOPO
========================= */

history.scrollRestoration = "manual";

window.onload = () => {

    window.scrollTo(0, 0);

};


/* =========================
PARALLAX
========================= */

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    document.body.style.backgroundPositionY =
    `${scroll * 0.2}px`;

});


/* =========================
CARDS DEPOIMENTOS
========================= */

const cards = document.querySelectorAll(".bloco-video");

cards.forEach((card) => {

    const video = card.querySelector("video");

    // CLICA NO CARD
    card.addEventListener("click", (e) => {

        // SE CLICOU NO VIDEO
        // NÃO MUDA CARD
        if(e.target === video){
            return;
        }

        ativarCard(card);

    });

    // DUPLO CLIQUE NO VIDEO
    // ABRE O CARD
    video.addEventListener("dblclick", () => {

        ativarCard(card);

    });

});


function ativarCard(card){

    cards.forEach((item) => {
        item.classList.remove("ativo");
    });

    card.classList.add("ativo");

}const cards = document.querySelectorAll(".bloco-video");

cards.forEach((card) => {

    const video = card.querySelector("video");

    // REMOVE autoplay do HTML
    video.autoplay = false;

    // CARD CLICK
    card.addEventListener("click", () => {

        // REMOVE DOS OUTROS
        cards.forEach((item) => {

            item.classList.remove("ativo");

            const otherVideo =
            item.querySelector("video");

            otherVideo.pause();

            otherVideo.currentTime = 0;

            otherVideo.muted = true;

        });

        // ATIVA CARD
        card.classList.add("ativo");

        // ATIVA SOM
        video.muted = false;

        // TOCA VIDEO
        video.play();

    });

});