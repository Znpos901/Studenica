import { initRouter } from './router.js';

document.addEventListener('DOMContentLoaded', () => {

    if (window.lucide) {
        window.lucide.createIcons();
    }


    initRouter();


    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('py-1', 'shadow-xl');
            header.classList.remove('py-2');
        } else {
            header.classList.add('py-2');
            header.classList.remove('py-1', 'shadow-xl');
        }
    });
});
