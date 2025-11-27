import { renderHome, renderNews, renderMajors, renderAdmissions, renderAbout, renderContact } from './views.js';

const routes = {
    'home': renderHome,
    'news': renderNews,
    'majors': renderMajors,
    'admissions': renderAdmissions,
    'about': renderAbout,
    'contact': renderContact
};

export function initRouter() {
    function handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const appContainer = document.getElementById('app-container');
        const renderer = routes[hash] || renderHome;


        appContainer.style.opacity = '0';
        
        setTimeout(() => {
            appContainer.innerHTML = renderer();

            if (window.lucide) {
                window.lucide.createIcons();
            }
            window.scrollTo(0, 0);
            appContainer.style.opacity = '1';
        }, 200); // Wait for fade out
    }

    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('load', handleRoute);
    

    handleRoute();
}
