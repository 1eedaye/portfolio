const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('nav a');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach((link)=> {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');

        navLinks.forEach((item) =>{
            item.classList.remove('active');

        });
        link.classList.add('active');
    });
});

const modal = document.querySelector('#modal');
const mTitle = document.querySelector('#m-title');
const mText = document.querySelector('#m-text');
const closeBtn = modal.querySelector('.close');

document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
        mTitle.textContent = card.querySelector('h3').textContent;
        mText.textContent = card.querySelector('p').textContent;
        modal.classList.add('show');
    });
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

AOS.init({
    duration: 800,
    once: true
});