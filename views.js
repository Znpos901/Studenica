import { content, images } from './data.js';

export function renderHome() {
    const featuresHtml = content.home.features.map(f => `
        <a href="${f.link}" class="group relative overflow-hidden rounded-sm shadow-xl border-4 border-studenica-blue bg-studenica-blue block">
            <div class="aspect-[4/5] overflow-hidden opacity-90 group-hover:opacity-100 transition-all duration-700">
                <img src="${f.img}" alt="${f.title}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter sepia-[0.4] group-hover:sepia-0">
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90"></div>
            <div class="absolute bottom-0 left-0 w-full p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 class="text-parchment font-cinzel text-2xl border-b-2 border-studenica-gold inline-block pb-2 mb-3 shadow-black drop-shadow-md">${f.title}</h3>
                <p class="text-parchment/90 text-sm font-garamond opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">${f.desc}</p>
            </div>
        </a>
    `).join('');

    return `
        <section class="relative h-[90vh] flex items-center justify-center overflow-hidden bg-studenica-blue">
            <div class="absolute inset-0 z-0">
                <img src="${images.hero}" alt="Studenica Monastery" class="w-full h-full object-cover opacity-60 filter contrast-125">
            </div>
            <div class="absolute inset-0 z-0 bg-gradient-to-b from-studenica-blue/30 via-transparent to-studenica-blue/90"></div>
            
            <div class="relative z-10 text-center px-4 max-w-5xl mx-auto fade-in pt-12">
                <div class="mb-6 inline-block animate-pulse-slow">
                    <i data-lucide="cross" class="w-20 h-20 text-studenica-gold mx-auto drop-shadow-2xl filter shadow-white"></i>
                </div>
                <h1 class="text-4xl md:text-6xl lg:text-7xl font-cinzel font-bold text-parchment mb-8 drop-shadow-lg tracking-wider leading-tight">
                    ${content.home.title}
                </h1>
                <div class="w-32 h-1 bg-studenica-gold mx-auto mb-8"></div>
                <p class="text-xl md:text-2xl font-garamond text-parchment mb-12 italic drop-shadow-md font-light max-w-3xl mx-auto">
                    ${content.home.subtitle}
                </p>
                <div class="flex flex-col sm:flex-row gap-6 justify-center">
                    <a href="#admissions" class="inline-block bg-studenica-red text-parchment font-cinzel font-bold py-4 px-10 border-2 border-studenica-gold hover:bg-studenica-gold hover:text-studenica-blue transition-all duration-300 shadow-xl rounded-sm uppercase tracking-widest text-sm hover:shadow-2xl transform hover:-translate-y-1">
                        ${content.home.cta}
                    </a>
                    <a href="#about" class="inline-block bg-transparent text-parchment font-cinzel font-bold py-4 px-10 border-2 border-parchment hover:bg-parchment hover:text-studenica-blue transition-all duration-300 shadow-xl rounded-sm uppercase tracking-widest text-sm hover:shadow-2xl transform hover:-translate-y-1">
                        Наша Традиција
                    </a>
                </div>
            </div>
        </section>

        <section class="bg-parchment py-24 px-6 border-b-4 border-studenica-gold relative">
            <div class="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-black/10 to-transparent"></div>
            <div class="container mx-auto max-w-4xl text-center relative z-10">
                <i data-lucide="scroll" class="w-12 h-12 text-studenica-blue mx-auto mb-6"></i>
                <h2 class="font-cinzel text-studenica-blue text-xl mb-8 tracking-[0.3em] uppercase">Реч Ректора</h2>
                <blockquote class="font-garamond text-2xl md:text-3xl text-gray-800 leading-relaxed italic mb-10 text-justify md:text-center px-4 md:px-12 relative">
                    <span class="text-6xl text-studenica-gold absolute -top-8 -left-4 font-serif opacity-30">"</span>
                    ${content.home.intro}
                    <span class="text-6xl text-studenica-gold absolute -bottom-12 -right-4 font-serif opacity-30">"</span>
                </blockquote>
                <div class="flex justify-center space-x-3 text-studenica-gold opacity-60">
                    <i data-lucide="star" class="w-4 h-4"></i>
                    <i data-lucide="star" class="w-4 h-4"></i>
                    <i data-lucide="star" class="w-4 h-4"></i>
                </div>
            </div>
        </section>

        <section class="bg-parchment-dark py-24 px-6 relative overflow-hidden">
             <div class="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
            <div class="container mx-auto max-w-7xl relative z-10">
                <div class="text-center mb-16">
                     <span class="text-studenica-red font-cinzel text-sm tracking-widest uppercase block mb-2">Академски Пут</span>
                     <h2 class="font-cinzel text-4xl text-studenica-blue uppercase tracking-widest">Студијски Програми</h2>
                     <div class="w-16 h-1 bg-studenica-gold mx-auto mt-6"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    ${featuresHtml}
                </div>
            </div>
        </section>
    `;
}

export function renderNews() {
    const newsHtml = content.news.map(item => `
        <article class="bg-white shadow-lg border-l-4 border-studenica-gold mb-12 slide-up group overflow-hidden rounded-sm hover:shadow-2xl transition-all duration-500">
            <details class="w-full cursor-pointer">
                <summary class="flex flex-col md:flex-row gap-0 list-none relative">
                    <div class="md:w-5/12 h-64 md:h-auto overflow-hidden relative border-r border-gray-100">
                        <img src="${item.image}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105">
                        <div class="absolute top-0 left-0 bg-studenica-gold text-studenica-blue px-4 py-1 text-xs font-bold font-cinzel z-10 uppercase tracking-wider shadow">
                            ${item.date}
                        </div>
                    </div>
                    <div class="md:w-7/12 p-8 flex flex-col justify-center bg-white">
                        <h3 class="text-2xl font-garamond font-bold text-studenica-blue mb-3 leading-tight group-hover:text-studenica-red transition-colors">${item.title}</h3>
                        <p class="text-gray-600 font-garamond text-lg leading-relaxed mb-6 line-clamp-3">${item.summary}</p>
                        <div class="flex items-center text-studenica-gold font-cinzel text-xs font-bold uppercase tracking-widest mt-auto">
                            <span class="border-b border-transparent group-hover:border-studenica-gold transition-all">Прочитај више</span>
                            <i data-lucide="chevron-down" class="w-4 h-4 ml-2 group-open:rotate-180 transition-transform duration-300"></i>
                        </div>
                    </div>
                </summary>
                <div class="px-8 md:px-12 pb-10 pt-4 bg-parchment-dark/30 border-t border-gray-100">
                    <div class="prose prose-lg max-w-none font-garamond text-gray-800 text-justify">
                        <p>${item.fullText}</p>
                    </div>
                    <div class="mt-6 p-3 bg-white border border-gray-200 rounded-sm text-center">
                         <p class="text-xs text-gray-500 italic font-garamond">
                            <i data-lucide="camera" class="inline w-3 h-3 mr-1 text-studenica-gold"></i>
                            ${item.caption}
                         </p>
                    </div>
                </div>
            </details>
        </article>
    `).join('');

    return `
        <div class="bg-parchment min-h-screen py-16 px-4 md:px-6 relative">
            <div class="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
            <div class="container mx-auto max-w-5xl relative z-10">
                <div class="text-center mb-16 fade-in">
                    <h2 class="text-4xl md:text-5xl font-cinzel text-studenica-blue mb-4 uppercase tracking-wider">Летопис Школе</h2>
                    <div class="w-24 h-1 bg-studenica-gold mx-auto"></div>
                    <p class="text-studenica-red font-garamond italic mt-4 text-xl">"Записујемо да се не заборави."</p>
                </div>
                <div class="space-y-4">
                    ${newsHtml}
                </div>
            </div>
        </div>
    `;
}

export function renderMajors() {
    const majorsHtml = content.majors.map((m, index) => `
        <div class="bg-white shadow-xl overflow-hidden border-t-4 border-studenica-blue flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} slide-up mb-16 group rounded-sm" style="animation-delay: ${index * 0.15}s">
            <div class="lg:w-1/2 relative min-h-[400px] overflow-hidden bg-studenica-blue">
                <img src="${m.image}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter contrast-110 opacity-90 group-hover:opacity-100" alt="${m.title}">
                <div class="absolute bottom-0 left-0 p-0 z-10">
                    <div class="bg-studenica-gold px-6 py-2 inline-block shadow-lg">
                         <span class="text-studenica-blue font-cinzel font-bold text-sm tracking-wider">${m.ects}</span>
                    </div>
                </div>
            </div>
            <div class="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center relative bg-white">
                <div class="absolute top-4 right-4 opacity-5">
                    <i data-lucide="book-open" class="w-24 h-24 text-studenica-blue"></i>
                </div>
                <h3 class="text-3xl font-cinzel font-bold text-studenica-blue mb-2 pb-2 border-b border-gray-100 inline-block mr-auto">${m.title}</h3>
                <h4 class="text-studenica-red font-garamond italic text-xl mb-6">${m.degree}</h4>
                
                <div class="font-garamond text-lg leading-relaxed text-gray-700 mb-8 text-justify">
                    ${m.desc}
                </div>

                <div class="mt-auto">
                    <a href="#admissions" class="inline-flex items-center text-studenica-blue font-cinzel font-bold text-xs uppercase border-b-2 border-studenica-blue pb-1 hover:text-studenica-red hover:border-studenica-red transition-colors group/btn">
                        <span>Аплицирај за програм</span>
                        <i data-lucide="arrow-right" class="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');

    return `
        <div class="bg-parchment min-h-screen py-16 px-6">
            <div class="container mx-auto max-w-6xl">
                <div class="text-center mb-20 fade-in">
                    <span class="text-studenica-gold font-cinzel text-sm tracking-[0.3em] uppercase block mb-2">Академска понуда</span>
                    <h2 class="text-4xl md:text-5xl font-cinzel text-studenica-blue mb-6 uppercase tracking-widest">Студијски Програми</h2>
                    <p class="text-xl font-garamond text-gray-600 italic max-w-2xl mx-auto">
                        "Циљ није пуко копирање, већ усвајање језика којим се слика Вечност."
                    </p>
                </div>
                <div>
                    ${majorsHtml}
                </div>
            </div>
        </div>
    `;
}

export function renderAdmissions() {
    const requirementsList = content.admissions.requirements.map(r => `
        <li class="flex items-start mb-4 p-4 bg-white/50 border-l-4 border-studenica-red hover:bg-white transition-colors shadow-sm">
            <i data-lucide="check-circle" class="w-5 h-5 text-studenica-red mr-4 mt-1 flex-shrink-0"></i>
            <span class="text-lg font-garamond text-gray-800 leading-tight">${r}</span>
        </li>
    `).join('');

    const quotaRows = content.admissions.quotas.map(q => `
        <tr class="border-b border-studenica-blue/10 hover:bg-studenica-gold/10 transition-colors">
            <td class="p-4 font-cinzel font-bold text-studenica-blue text-sm">${q.program}</td>
            <td class="p-4 font-garamond text-gray-800 text-center">${q.budget}</td>
            <td class="p-4 font-garamond text-gray-800 text-center border-l border-studenica-blue/10">${q.self}</td>
        </tr>
    `).join('');

    return `
        <div class="bg-parchment min-h-screen py-16 px-4 md:px-6">
            <div class="container mx-auto max-w-5xl">
                <div class="bg-white shadow-2xl p-8 md:p-16 border-t-8 border-studenica-blue fade-in relative overflow-hidden rounded-sm">
                     <div class="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none transform translate-x-1/3 -translate-y-1/3 rotate-12">
                         <img src="${images.pattern}" class="w-full h-full object-cover">
                    </div>

                    <div class="text-center mb-12 relative z-10">
                        <h2 class="text-4xl font-cinzel text-studenica-blue mb-3 uppercase tracking-widest">Упис 2025</h2>
                        <p class="font-garamond text-studenica-gold italic text-xl">Добродошли будући чувари баштине</p>
                    </div>
                    
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 relative z-10">
                        <div>
                             <h3 class="text-lg font-cinzel text-studenica-blue mb-6 flex items-center border-b border-studenica-gold pb-2 uppercase tracking-wide">
                                <i data-lucide="clipboard-list" class="w-5 h-5 mr-3 text-studenica-gold"></i> Услови
                            </h3>
                            <ul class="space-y-2">
                                ${requirementsList}
                            </ul>
                        </div>
                        <div>
                             <h3 class="text-lg font-cinzel text-studenica-blue mb-6 flex items-center border-b border-studenica-gold pb-2 uppercase tracking-wide">
                                <i data-lucide="calendar" class="w-5 h-5 mr-3 text-studenica-gold"></i> Календар
                            </h3>
                            <div class="bg-studenica-blue text-parchment p-8 shadow-lg rounded-sm relative overflow-hidden">
                                <div class="absolute inset-0 opacity-10 pattern-bg"></div>
                                <div class="space-y-5 relative z-10">
                                    ${content.admissions.deadlines.map(d => `
                                        <div class="flex justify-between items-center border-b border-studenica-gold/20 pb-2 last:border-0">
                                            <div class="font-bold font-cinzel text-xs tracking-widest text-studenica-gold uppercase">${d.period}</div>
                                            <div class="font-garamond text-parchment text-lg">${d.date}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mb-16 relative z-10">
                        <h3 class="text-lg font-cinzel text-studenica-blue mb-6 flex items-center border-b border-studenica-gold pb-2 uppercase tracking-wide">
                            <i data-lucide="users" class="w-5 h-5 mr-3 text-studenica-gold"></i> Квоте за упис
                        </h3>
                        <div class="overflow-x-auto border border-studenica-blue/10 rounded-sm">
                            <table class="w-full text-left">
                                <thead class="bg-parchment-dark">
                                    <tr>
                                        <th class="p-4 font-cinzel text-xs text-studenica-red uppercase tracking-widest">Студијски Програм</th>
                                        <th class="p-4 font-cinzel text-xs text-studenica-red uppercase tracking-widest text-center">Буџет</th>
                                        <th class="p-4 font-cinzel text-xs text-studenica-red uppercase tracking-widest text-center border-l border-studenica-blue/10">Самофинансирање</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${quotaRows}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="bg-parchment p-8 border-l-4 border-studenica-red mb-12 relative z-10">
                        <h4 class="font-cinzel font-bold text-studenica-red mb-3 text-sm uppercase tracking-widest">Кодекс понашања</h4>
                        <p class="font-garamond text-gray-800 text-lg leading-relaxed italic text-justify">
                            "${content.admissions.dressCode}"
                        </p>
                    </div>

                    <div class="text-center pt-8 border-t border-gray-200 relative z-10">
                        <button class="bg-studenica-red text-parchment px-12 py-5 font-cinzel font-bold hover:bg-studenica-blue transition-colors duration-300 shadow-xl text-sm uppercase tracking-widest rounded-sm">
                            Преузми Конкурс (PDF)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function renderAbout() {
    return `
        <div class="bg-parchment min-h-screen py-16 px-4 md:px-6">
            <div class="container mx-auto max-w-6xl">
                <div class="bg-white shadow-2xl overflow-hidden border-t-4 border-studenica-gold fade-in rounded-sm">
                    <div class="relative h-96">
                        <img src="${images.hero}" class="w-full h-full object-cover" alt="Studenica Panorama">
                        <div class="absolute inset-0 bg-gradient-to-t from-studenica-blue via-transparent to-transparent opacity-90"></div>
                        <div class="absolute bottom-0 left-0 p-8 md:p-16 z-10">
                             <h2 class="font-cinzel text-4xl md:text-6xl text-parchment mb-2 uppercase drop-shadow-lg">О Нама</h2>
                             <div class="w-32 h-1 bg-studenica-gold shadow-lg"></div>
                        </div>
                    </div>
                    
                    <div class="p-8 md:p-16 flex flex-col md:flex-row gap-16">
                        <div class="md:w-2/3 prose prose-lg font-garamond text-gray-800 text-justify">
                            <h3 class="font-cinzel text-studenica-blue text-xl mb-6 uppercase tracking-widest border-b border-gray-200 pb-2">${content.about.title}</h3>
                            
                            <p class="first-letter:text-7xl first-letter:float-left first-letter:mr-4 first-letter:text-studenica-red first-letter:font-cinzel line-clamp-none mb-8 leading-relaxed">
                                ${content.about.history}
                            </p>
                            
                            <div class="my-10 p-8 bg-parchment border-r-4 border-studenica-blue relative shadow-inner">
                                <i data-lucide="quote" class="absolute top-4 left-4 w-8 h-8 text-studenica-gold opacity-40"></i>
                                <p class="italic text-studenica-blue font-bold text-xl relative z-10 text-center leading-relaxed">
                                    "Ми се враћамо суштини уметности – богослужењу."
                                </p>
                            </div>

                            <h4 class="font-cinzel text-studenica-blue text-lg mb-4 mt-8 uppercase tracking-wide">Веза са Студеницом</h4>
                            <p class="mb-6 leading-relaxed">${content.about.connection}</p>
                            
                            <p class="font-bold text-studenica-red mt-8">${content.about.mission}</p>
                        </div>

                        <div class="md:w-1/3 space-y-8">
                            <div class="bg-parchment p-6 border border-gray-200 shadow-md text-center">
                                <h4 class="font-cinzel text-studenica-blue font-bold mb-4 text-xs uppercase tracking-widest">Духовни Покровитељ</h4>
                                <div class="p-2 border border-studenica-gold/30 inline-block mb-4">
                                    <img src="${images.iconography}" class="w-full h-56 object-cover sepia-[0.3]" alt="Icon">
                                </div>
                                <p class="text-sm font-garamond italic text-gray-600">Свети Сава, први Архиепископ српски</p>
                            </div>
                            
                            <div class="bg-studenica-blue text-parchment p-8 text-center rounded-sm shadow-lg relative overflow-hidden">
                                <div class="absolute inset-0 opacity-10 pattern-bg"></div>
                                <i data-lucide="landmark" class="w-12 h-12 mx-auto mb-4 text-studenica-gold relative z-10"></i>
                                <div class="text-4xl font-cinzel font-bold text-studenica-gold mb-2 relative z-10">1209.</div>
                                <div class="text-xs font-garamond uppercase tracking-widest opacity-80 relative z-10">Година живописа</div>
                            </div>

                             <div class="p-6 border-2 border-studenica-gold text-center bg-white">
                                <h4 class="font-cinzel text-studenica-red font-bold mb-2 uppercase text-xs tracking-widest">Оснивач</h4>
                                <p class="font-garamond text-gray-800 text-lg">Манастир Студеница<br><span class="text-sm text-gray-500 italic">Епархија Жичка</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function renderContact() {
    return `
        <div class="min-h-screen flex items-center justify-center bg-parchment py-12 px-4 relative">
            <div class="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
            
            <div class="bg-white w-full max-w-6xl shadow-2xl flex flex-col md:flex-row overflow-hidden border-t-4 border-studenica-gold slide-up rounded-sm z-10">
                <div class="md:w-5/12 bg-studenica-blue text-parchment p-12 flex flex-col justify-between relative overflow-hidden">
                     <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style="background-image: url('${images.pattern}'); background-size: 300px;"></div>
                    <div class="relative z-10">
                        <h2 class="text-4xl font-cinzel mb-12 text-studenica-gold uppercase tracking-widest border-b border-studenica-gold/30 pb-4">Контакт</h2>
                        <div class="space-y-10 font-garamond text-xl">
                            <div class="flex items-start group">
                                <div class="w-10 h-10 bg-studenica-gold/10 rounded-full flex items-center justify-center mr-6 border border-studenica-gold shrink-0">
                                    <i data-lucide="map-pin" class="w-5 h-5 text-studenica-gold"></i>
                                </div>
                                <div>
                                    <span class="text-studenica-gold text-xs font-cinzel block mb-1 uppercase tracking-widest">Адреса</span>
                                    <span class="leading-tight block text-sm md:text-lg opacity-90">${content.contact.address}</span>
                                </div>
                            </div>
                            <div class="flex items-start group">
                                <div class="w-10 h-10 bg-studenica-gold/10 rounded-full flex items-center justify-center mr-6 border border-studenica-gold shrink-0">
                                    <i data-lucide="mail" class="w-5 h-5 text-studenica-gold"></i>
                                </div>
                                <div>
                                    <span class="text-studenica-gold text-xs font-cinzel block mb-1 uppercase tracking-widest">Е-пошта</span>
                                    <span class="text-sm md:text-lg opacity-90">${content.contact.email}</span>
                                </div>
                            </div>
                            <div class="flex items-start group">
                                <div class="w-10 h-10 bg-studenica-gold/10 rounded-full flex items-center justify-center mr-6 border border-studenica-gold shrink-0">
                                    <i data-lucide="phone" class="w-5 h-5 text-studenica-gold"></i>
                                </div>
                                <div>
                                    <span class="text-studenica-gold text-xs font-cinzel block mb-1 uppercase tracking-widest">Телефон</span>
                                    <span class="text-sm md:text-lg opacity-90">${content.contact.phone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="relative z-10 mt-16 border-t border-studenica-gold/30 pt-6">
                        <h3 class="font-cinzel text-xs text-studenica-gold mb-2 tracking-widest uppercase flex items-center">
                            <i data-lucide="clock" class="w-3 h-3 mr-2"></i> Радно Време Секретаријата
                        </h3>
                        <p class="font-garamond text-sm opacity-70">${content.contact.hours}</p>
                    </div>
                </div>
                
                <div class="md:w-7/12 p-12 md:p-16 bg-white relative">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-parchment rounded-bl-full z-0 pointer-events-none opacity-50"></div>
                    <h3 class="text-2xl font-cinzel text-studenica-blue mb-8 relative z-10 uppercase tracking-wide">Пишите нам</h3>
                    <form class="space-y-6 relative z-10" onsubmit="event.preventDefault(); alert('Ваша порука је послата. Бог Вас благословио.');">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-studenica-red font-bold font-cinzel text-xs mb-2 tracking-widest">ИМЕ И ПРЕЗИМЕ</label>
                                <input type="text" required class="w-full border-b border-gray-300 focus:border-studenica-blue outline-none py-2 font-garamond text-lg transition-colors bg-transparent placeholder-gray-300">
                            </div>
                            <div>
                                <label class="block text-studenica-red font-bold font-cinzel text-xs mb-2 tracking-widest">ТЕЛЕФОН</label>
                                <input type="tel" class="w-full border-b border-gray-300 focus:border-studenica-blue outline-none py-2 font-garamond text-lg transition-colors bg-transparent placeholder-gray-300">
                            </div>
                        </div>
                        <div>
                            <label class="block text-studenica-red font-bold font-cinzel text-xs mb-2 tracking-widest">ЕЛЕКТРОНСКА ПОШТА</label>
                            <input type="email" required class="w-full border-b border-gray-300 focus:border-studenica-blue outline-none py-2 font-garamond text-lg transition-colors bg-transparent placeholder-gray-300">
                        </div>
                        <div>
                            <label class="block text-studenica-red font-bold font-cinzel text-xs mb-2 tracking-widest">ПОРУКА</label>
                            <textarea rows="4" required class="w-full border-b border-gray-300 focus:border-studenica-blue outline-none py-2 font-garamond text-lg transition-colors bg-transparent placeholder-gray-300 resize-none"></textarea>
                        </div>
                        <div class="pt-6">
                            <button type="submit" class="w-full md:w-auto bg-studenica-blue text-parchment px-10 py-4 font-cinzel font-bold hover:bg-studenica-gold hover:text-studenica-blue transition-all duration-300 shadow-lg uppercase tracking-widest rounded-sm flex items-center justify-center text-sm">
                                <span class="mr-2">Пошаљи Упит</span>
                                <i data-lucide="send" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}
