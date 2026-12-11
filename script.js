document.addEventListener("DOMContentLoaded", () => {
    const langToggle = document.getElementById("langToggle");

    // ----------LANGUAGE (sv/en)----------
    const translations = {
        en: {
            "nav.home": "Home",
            "nav.about": "About",
            "nav.knowledge": "Knowledge",
            "nav.projects": "Projects",
            "nav.build": "The Build",
            "nav.testimonial": "Testimonial",
            "nav.contact": "Contact",
            "hero.role": "Fullstack Developer .NET",
            "hero.desc":
                "System developer based in Gothenburg passionate about building scalable and reliable software. I turn complex ideas into simple, effective solutions.",
            "hero.cv": "My CV",
            "hero.contact": "Contact Me",
            "about.title": "About Me",
            "about.p1":
                "Hi! My name is Hannes, and I'm a highly motivated and driven software developer. When I take on a challenge, I never give up until I have made it as good as it can be. I also make sure that I have a deep understanding of the code I write so that I can easily maintain and improve applications over time.",
            "about.p2":
                "I started coding about a year ago, and from the very first moment, it felt like something I was meant to do. Since then, I have dedicated countless hours to learning new technologies, building personal projects, and expanding my knowledge of software development. Every challenge I face is an opportunity to learn something new and become a better developer.",
            "about.p3":
                "What I love most about programming is the process of creating something from nothing. Starting with just an idea and gradually turning it into a fully working application is incredibly rewarding. That sense of accomplishment is what keeps me motivated to continue learning and building new things.",
            "knowledge.skills": "My Skills",
            "knowledge.experience": "My Experience",
            "knowledge.proficient": "Proficient",
            "knowledge.novice": "Novice",
            "knowledge.intermediate": "Intermediate",
            "tip.proficient":
                "<strong>Proficient</strong><br />Can design, develop, and maintain complex software systems independently.",
            "tip.novice":
                "<strong>Novice</strong><br />Basic knowledge, guidance and support needed.",
            "tip.intermediate":
                "<strong>Intermediate</strong><br />Comfortable with the technology, able to mentor others.",
            "note.csharp": "This is the language i am most well-versed in.",
            "note.sql":
                "I have good experience managing a SQL-Database towards a C# application. I have basic knowledge of SQL queries.",
            "note.html":
                "I am very used to working with HTML structure and i have multiple previous experiences working with HTML.",
            "note.css":
                "I am well-versed in working with CSS. I can easily navigate and apply the use of best practise in CSS solutions.",
            "note.js":
                "I have previous knowledge of javascript syntax. I can easily look at a part of coed and expand on it with the help of object oriented programming.",
            "projects.title": "My Projects",
            "project.restapi.title": "Ads REST API",
            "project.restapi.p1":
                "A REST API for classified ads built with ASP.NET Core, exposing full CRUD endpoints plus PATCH for safe partial updates.",
            "project.restapi.p2":
                "EF Core and SQL Server handle persistence and seeded data, while DTO models and OpenAPI keep every endpoint clean and discoverable.",
            "project.bank.title": "Obsidian Bank",
            "project.bank.p1":
                "A fullstack .NET banking app built with Razor Pages, EF Core and SQL Server, featuring secure login, customer search and live account transfers.",
            "project.bank.p2":
                "A companion console app flags suspicious transactions above set thresholds and writes per-country text reports, reusing the shared data layer.",
            "project.soundwall.title": "Soundwall Portfolio",
            "project.soundwall.p1":
                "A portfolio website crafted for a music producer, built to showcase their sound and creative identity through a bold, immersive visual style.",
            "project.soundwall.p2":
                "Made with pure HTML, CSS and JavaScript, it pairs smooth animations with a responsive layout, without any frameworks or dependencies.",
            "project.zoo.title": "Zoo Website",
            "project.zoo.p1":
                "This website was made for my introductory course in dynamic webdesign.",
            "project.zoo.p2":
                "I found it really interesting working with new css functionality I had not worked with before, such as display grid and flex.",
            "project.hotel.title": "Quantity Hotel App",
            "project.hotel.p1":
                "The purpose with this app was to make a system that could handle a hotel booking system for rooms,guests, bookings and invoices.",
            "project.hotel.p2":
                "The app itself is connected to a SQL Server local database. This was my introductory project to database management.",
            "project.snake.title": "Snake Game Website",
            "project.snake.p1":
                "This was a group project made for my course in dynamic webdesing. This gave me alot of experience with css and html aswell as basic javascript function.",
            "project.snake.p2":
                "It was also very interesting to write code with game functions instead of the normal administrative work I usually work with.",
            "project.btn.demo": "Live Demo",
            "project.btn.github": "Github Page",
            "testimonial.title": "What People Say",
            "quote.sam":
                '"Hannes is a driven and curious developer. In a short time he shows signs of good problem-solving skills and understanding of code"',
            "role.sam": "Fullstack Developer Svenska Spel",
            "quote.alec":
                '"Hannes is an ever curious, thoughtful and adaptive person. He always tries to improve upon his last work, even when such improvements will be difficult. He\'s a fast learner, and is never afraid to ask clarifying questions if, and when they are needed."',
            "role.alec": "Fullstack Trainee YH Akademin",
            "quote.richard": '"Hannes is an incredibly engaged and knowledgeable student with exceptional social skills. I give him my highest recommendations."',
            "role.richard": "CEO - RECademy AB",
            "contact.title": "Contact Me",
            "contact.open": "Open form",
            "contact.desc":
                "Thanks for visiting my portfolio. If you'd like to discuss a project, collaboration, or career opportunity, feel free to send me a message.",
            "modal.title": "Get In Touch",
            "form.name": "Name",
            "form.email": "Email",
            "form.subject": "Subject",
            "form.message": "Your Message",
            "form.name.ph": "John Doe",
            "form.email.ph": "John.Doe@gmail.com",
            "form.subject.ph": "What is your errand about?",
            "form.message.ph": "Enter message here...",
            "form.submit": "Submit",
            "form.name.title": "Numbers not allowed",
            "form.email.title": "Invalid email",
            "form.success.title": "Message sent!",
            "form.success.text":
                "Thanks for reaching out. I'll get back to you as soon as I can.",
            "form.error.title": "Something went wrong",
            "form.error.text":
                "Your message could not be sent. Please try again, or email me directly at Hansko9908@gmail.com.",
            "form.err.title": "Please check the form",
            "form.err.name": "Please enter your name.",
            "form.err.nameDigits": "Your name should not contain numbers.",
            "form.err.email": "Please enter your email address.",
            "form.err.emailInvalid": "Please enter a valid email address.",
            "form.err.subject": "Please enter a subject.",
            "form.err.message": "Please enter a message.",
            "form.topicLabel": "Topic",
            "topic.general": "General",
            "build.title": "Behind the Build",
            "build.intro":
                "This portfolio is the project. Here is how each section was designed and built - the decisions and the code behind what you can see.",
            "build.stat.none": "0 dependencies",
            "build.stat.responsive": "Responsive",
            "build.stat.vanilla": "Vanilla JS",
            "build.stat.a11y": "Accessible",
            "build.t1.tab": "Hero",
            "build.t1.title": "Responsive hero with art direction",
            "build.t1.lead":
                "One hero, three background images, chosen by screen size.",
            "build.t1.problem":
                "A single hero image looks wrong on phones and tablets - either awkwardly cropped or too heavy to load.",
            "build.t1.approach":
                "Media queries swap in a desktop, tablet and phone background, fixed in place with cover sizing and a parallax feel.",
            "build.t1.tradeoff":
                "Three images to produce and maintain, in exchange for a background that fits every device.",
            "build.t2.tab": "Navbar",
            "build.t2.title": "Sticky navbar and mobile menu",
            "build.t2.lead":
                "Navigation that always stays in reach and collapses into a hamburger on small screens.",
            "build.t2.problem":
                "Long pages need navigation that is always available, without pulling in a menu library.",
            "build.t2.approach":
                "A sticky bar plus a checkbox-driven hamburger toggle the menu on small screens with no JavaScript.",
            "build.t2.tradeoff":
                "The checkbox pattern keeps it dependency-free, but needs careful focus and layout handling.",
            "build.t3.tab": "Design system",
            "build.t3.title": "A palette held together by CSS variables",
            "build.t3.lead":
                "One set of custom properties drives the colours across the whole site.",
            "build.t3.problem":
                "Hard-coded colours drift, and the same blue slowly turns into five slightly different shades.",
            "build.t3.approach":
                "The palette lives in :root as custom properties - ink, baltic, deep space, steel and fresh sky - and sections reference them.",
            "build.t3.tradeoff":
                "A little indirection to read, but restyling the whole site becomes a change in one place.",
            "build.t4.tab": "Knowledge",
            "build.t4.title": "Skills table with a hover tooltip",
            "build.t4.lead":
                "Skills and experience in a table, with a tooltip explaining what each level means.",
            "build.t4.problem":
                "A plain table of skill levels leaves visitors guessing what Intermediate actually means.",
            "build.t4.approach":
                "Each level has a hidden tooltip, revealed on hover or focus and positioned from its own cell - no JavaScript.",
            "build.t4.tradeoff":
                "Pure CSS keeps it light, but the tooltip needs its own responsive placement on small screens.",
            "build.t5.tab": "Carousel",
            "build.t5.title": "Scroll-driven testimonial carousel",
            "build.t5.lead":
                "Testimonials slide sideways as the page scrolls, tying motion to scroll position.",
            "build.t5.problem":
                "A row of testimonials either overflows off-screen or needs a bulky slider plugin.",
            "build.t5.approach":
                "The section is made as tall as the track is wide, and each tick of scroll moves the track by the same fraction.",
            "build.t5.tradeoff":
                "It couples the section height to the content width, but gives smooth, dependency-free motion.",
            "build.t6.tab": "Contact",
            "build.t6.title": "Modal contact form and validation",
            "build.t6.lead":
                "A contact form in a modal, closed with Escape or a backdrop click, validated with HTML patterns.",
            "build.t6.problem":
                "Contact forms are easy to submit by accident, or with a name or email that was never valid.",
            "build.t6.approach":
                "The modal locks background scroll and closes on Escape or backdrop click, while the form validates name and email with pattern rules.",
            "build.t6.tradeoff":
                "Native validation is instant and free, but each rule needs a title so the message is clear.",
            "build.t7.tab": "Live data",
            "build.t7.title": "Live weather from an API",
            "build.t7.lead":
                "Ask for your location, then show your local weather - with clean loading and error states.",
            "build.t7.problem":
                "Third-party APIs are slow or go down, and a broken widget ruins an otherwise polished page.",
            "build.t7.approach":
                "Geolocation feeds the OpenWeather API, with its own loading and error states and tidied-up city names.",
            "build.t7.tradeoff":
                "It needs location permission and an API key, but turns a static footer into something live.",
            "build.tag.problem": "Problem",
            "build.tag.approach": "Approach",
            "build.tag.tradeoff": "Trade-off",
            "build.demo.apiRun": "Try it",
            "build.demo.apiLoading": "Contacting the weather service...",
            "build.demo.apiSuccess": "Live data:",
            "build.demo.apiError":
                "Service unavailable - showing a safe fallback.",
        },
        sv: {
            "nav.home": "Hem",
            "nav.about": "Om mig",
            "nav.knowledge": "Kunskap",
            "nav.projects": "Projekt",
            "nav.build": "Bygget",
            "nav.testimonial": "Omdömen",
            "nav.contact": "Kontakt",
            "hero.role": "Fullstackutvecklare .NET",
            "hero.desc":
                "Systemutvecklare baserad i Göteborg med passion för att bygga skalbar och pålitlig mjukvara. Jag förvandlar komplexa idéer till enkla och effektiva lösningar.",
            "hero.cv": "Mitt CV",
            "hero.contact": "Kontakta mig",
            "about.title": "Om mig",
            "about.p1":
                "Hej! Jag heter Hannes och jag är en mycket motiverad och driven mjukvaruutvecklare. När jag tar mig an en utmaning ger jag aldrig upp förrän jag har gjort den så bra som möjligt. Jag ser också till att verkligen förstå koden jag skriver så att jag enkelt kan underhålla och förbättra applikationer över tid.",
            "about.p2":
                "Jag började koda för ungefär ett år sedan och från första stund kändes det som något jag var menad att göra. Sedan dess har jag lagt otaliga timmar på att lära mig nya teknologier, bygga egna projekt och utöka min kunskap inom mjukvaruutveckling. Varje utmaning jag möter är en möjlighet att lära mig något nytt och bli en bättre utvecklare.",
            "about.p3":
                "Det jag älskar mest med programmering är processen att skapa något ur ingenting. Att börja med bara en idé och gradvis förvandla den till en fullt fungerande applikation är otroligt givande. Den känslan av prestation är det som håller mig motiverad att fortsätta lära och bygga nya saker.",
            "knowledge.skills": "Mina färdigheter",
            "knowledge.experience": "Min erfarenhet",
            "knowledge.proficient": "Avancerad",
            "knowledge.novice": "Nybörjare",
            "knowledge.intermediate": "Medel",
            "tip.proficient":
                "<strong>Avancerad</strong><br />Kan självständigt designa, utveckla och underhålla komplexa mjukvarusystem.",
            "tip.novice":
                "<strong>Nybörjare</strong><br />Grundläggande kunskap, behöver vägledning och stöd.",
            "tip.intermediate":
                "<strong>Medel</strong><br />Bekväm med teknologin, kan vägleda andra.",
            "note.csharp": "Detta är språket jag är mest kunnig inom.",
            "note.sql":
                "Jag har god erfarenhet av att hantera en SQL-databas mot en C#-applikation. Jag har grundläggande kunskaper i SQL-frågor.",
            "note.html":
                "Jag är mycket van vid att arbeta med HTML-struktur och har flera tidigare erfarenheter av att arbeta med HTML.",
            "note.css":
                "Jag är väl förtrogen med att arbeta med CSS. Jag kan enkelt navigera och tillämpa bästa praxis i CSS-lösningar.",
            "note.js":
                "Jag har tidigare kunskaper i JavaScript-syntax. Jag kan enkelt titta på en del kod och bygga vidare på den med hjälp av objektorienterad programmering.",
            "projects.title": "Mina projekt",
            "project.restapi.title": "Annonser REST API",
            "project.restapi.p1":
                "Ett REST-API för annonser byggt med ASP.NET Core, med fullständiga CRUD-endpoints och PATCH för säkra deluppdateringar.",
            "project.restapi.p2":
                "EF Core och SQL Server hanterar persistens och seedad data, medan DTO-modeller och OpenAPI håller varje endpoint tydlig och dokumenterad.",
            "project.bank.title": "Obsidian Bank",
            "project.bank.p1":
                "En fullstack .NET-bankapp byggd med Razor Pages, EF Core och SQL Server, med säker inloggning, kundsökning och kontotransaktioner i realtid.",
            "project.bank.p2":
                "En separat konsolapp flaggar misstänkta transaktioner över satta gränser och skriver textrapporter per land via det delade datalagret.",
            "project.soundwall.title": "Soundwall-portfolio",
            "project.soundwall.p1":
                "En portfoliowebbplats skapad för en musikproducent, byggd för att lyfta fram hens sound och kreativa identitet med en djärv och immersiv stil.",
            "project.soundwall.p2":
                "Byggd helt i ren HTML, CSS och JavaScript, med mjuka animationer och en responsiv layout utan några ramverk eller beroenden.",
            "project.zoo.title": "Zoo-webbplats",
            "project.zoo.p1":
                "Den här webbplatsen gjordes för min introduktionskurs i dynamisk webbdesign.",
            "project.zoo.p2":
                "Jag tyckte det var väldigt intressant att arbeta med ny CSS-funktionalitet jag inte hade arbetat med tidigare, såsom display grid och flex.",
            "project.hotel.title": "Quantity Hotellapp",
            "project.hotel.p1":
                "Syftet med den här appen var att skapa ett system som kunde hantera ett hotellbokningssystem för rum, gäster, bokningar och fakturor.",
            "project.hotel.p2":
                "Appen är kopplad till en lokal SQL Server-databas. Detta var mitt introduktionsprojekt inom databashantering.",
            "project.snake.title": "Ormspel-webbplats",
            "project.snake.p1":
                "Detta var ett grupprojekt gjort för min kurs i dynamisk webbdesign. Det gav mig mycket erfarenhet av CSS och HTML samt grundläggande JavaScript-funktioner.",
            "project.snake.p2":
                "Det var också väldigt intressant att skriva kod med spelfunktioner istället för det vanliga administrativa arbete jag brukar arbeta med.",
            "project.btn.demo": "Live-demo",
            "project.btn.github": "GitHub-sida",
            "testimonial.title": "Vad folk säger",
            "quote.sam":
                '"Hannes är en driven och nyfiken utvecklare. På kort tid visar han prov på god problemlösningsförmåga och förståelse för kod."',
            "role.sam": "Fullstackutvecklare Svenska Spel",
            "quote.alec":
                '"Hannes är en ständigt nyfiken, eftertänksam och anpassningsbar person. Han försöker alltid förbättra sitt senaste arbete, även när sådana förbättringar är svåra. Han är en snabb inlärare och är aldrig rädd för att ställa klargörande frågor när de behövs."',
            "role.alec": "Fullstack Trainee YH Akademin",
            "quote.richard": '"Hannes är en otrolig engagerad och kunnig student med utomordentliga sociala färdigheter. Jag ger honom mina allra högsta rekommendationer."',
            "role.richard": "VD - RECademy AB",
            "contact.title": "Kontakta mig",
            "contact.open": "Öppna formulär",
            "contact.desc":
                "Tack för att du besöker min portfolio. Om du vill diskutera ett projekt, samarbete eller karriärmöjlighet är du välkommen att skicka ett meddelande till mig.",
            "modal.title": "Hör av dig",
            "form.name": "Namn",
            "form.email": "E-post",
            "form.subject": "Ämne",
            "form.message": "Ditt meddelande",
            "form.name.ph": "John Doe",
            "form.email.ph": "John.Doe@gmail.com",
            "form.subject.ph": "Vad gäller ditt ärende?",
            "form.message.ph": "Skriv ditt meddelande här...",
            "form.submit": "Skicka",
            "form.name.title": "Siffror är inte tillåtna",
            "form.email.title": "Ogiltig e-post",
            "form.success.title": "Meddelandet skickat!",
            "form.success.text":
                "Tack för att du hör av dig. Jag återkommer så snart jag kan.",
            "form.error.title": "Något gick fel",
            "form.error.text":
                "Ditt meddelande kunde inte skickas. Försök igen, eller mejla mig direkt på Hansko9908@gmail.com.",
            "form.err.title": "Kontrollera formuläret",
            "form.err.name": "Ange ditt namn.",
            "form.err.nameDigits": "Namnet får inte innehålla siffror.",
            "form.err.email": "Ange din e-postadress.",
            "form.err.emailInvalid": "Ange en giltig e-postadress.",
            "form.err.subject": "Ange ett ämne.",
            "form.err.message": "Skriv ett meddelande.",
            "form.topicLabel": "Kategori",
            "topic.general": "Allmänt",
            "build.title": "Bakom kulisserna",
            "build.intro":
                "Den här portfolion är projektet. Här är hur varje sektion designades och byggdes - besluten och koden bakom det du ser.",
            "build.stat.none": "0 beroenden",
            "build.stat.responsive": "Responsiv",
            "build.stat.vanilla": "Vanilla JS",
            "build.stat.a11y": "Tillgänglig",
            "build.t1.tab": "Hero",
            "build.t1.title": "Responsiv hero med art direction",
            "build.t1.lead":
                "En hero, tre bakgrundsbilder, valda efter skärmstorlek.",
            "build.t1.problem":
                "En enda hero-bild ser fel ut på mobil och surfplatta - antingen felbeskuren eller för tung att ladda.",
            "build.t1.approach":
                "Media queries byter in en desktop-, surfplatte- och mobilbakgrund, fixerad på plats med cover och en parallax-känsla.",
            "build.t1.tradeoff":
                "Tre bilder att ta fram och underhålla, i utbyte mot en bakgrund som passar varje enhet.",
            "build.t2.tab": "Navbar",
            "build.t2.title": "Sticky navbar och mobilmeny",
            "build.t2.lead":
                "Navigering som alltid är inom räckhåll och fälls ihop till en hamburgare på små skärmar.",
            "build.t2.problem":
                "Långa sidor behöver navigering som alltid finns tillgänglig, utan att dra in ett menybibliotek.",
            "build.t2.approach":
                "En sticky meny plus en checkbox-styrd hamburgare växlar menyn på små skärmar helt utan JavaScript.",
            "build.t2.tradeoff":
                "Checkbox-mönstret håller det beroendefritt, men kräver omsorg om fokus och layout.",
            "build.t3.tab": "Designsystem",
            "build.t3.title": "En palett som hålls ihop av CSS-variabler",
            "build.t3.lead":
                "En uppsättning anpassade egenskaper styr färgerna över hela sidan.",
            "build.t3.problem":
                "Hårdkodade färger driver isär, och samma blå blir sakta fem olika nyanser.",
            "build.t3.approach":
                "Paletten bor i :root som anpassade egenskaper - ink, baltic, deep space, steel och fresh sky - och sektionerna refererar till dem.",
            "build.t3.tradeoff":
                "Lite indirektion att läsa, men att göra om hela sidans stil blir en ändring på ett ställe.",
            "build.t4.tab": "Kunskap",
            "build.t4.title": "Kompetenstabell med hover-tooltip",
            "build.t4.lead":
                "Kompetenser och erfarenhet i en tabell, med en tooltip som förklarar varje nivå.",
            "build.t4.problem":
                "En vanlig tabell över nivåer lämnar besökaren att gissa vad Intermediate egentligen betyder.",
            "build.t4.approach":
                "Varje nivå har en dold tooltip som visas vid hover eller fokus och positioneras från sin egen cell - utan JavaScript.",
            "build.t4.tradeoff":
                "Ren CSS håller det lätt, men tooltipen behöver egen responsiv placering på små skärmar.",
            "build.t5.tab": "Karusell",
            "build.t5.title": "Scrollstyrd karusell för omdömen",
            "build.t5.lead":
                "Omdömen glider i sidled medan sidan scrollas - rörelsen knyts till scrollpositionen.",
            "build.t5.problem":
                "En rad med omdömen hamnar antingen utanför skärmen eller kräver ett tungt slider-plugin.",
            "build.t5.approach":
                "Sektionen görs lika hög som spåret är brett, och varje scrolltick flyttar spåret med samma andel.",
            "build.t5.tradeoff":
                "Det kopplar sektionens höjd till innehållets bredd, men ger mjuk, beroendefri rörelse.",
            "build.t6.tab": "Kontakt",
            "build.t6.title": "Kontaktformulär i modal med validering",
            "build.t6.lead":
                "Ett kontaktformulär i en modal, stängs med Escape eller klick på bakgrunden, validerat med HTML-mönster.",
            "build.t6.problem":
                "Kontaktformulär skickas lätt av misstag, eller med ett namn eller en e-post som aldrig var giltig.",
            "build.t6.approach":
                "Modalen låser bakgrundens scroll och stängs med Escape eller bakgrundsklick, medan formuläret validerar namn och e-post med pattern-regler.",
            "build.t6.tradeoff":
                "Inbyggd validering är direkt och gratis, men varje regel behöver en title så meddelandet blir tydligt.",
            "build.t7.tab": "Live-data",
            "build.t7.title": "Live-väder från ett API",
            "build.t7.lead":
                "Frågar efter din plats och visar ditt lokala väder - med tydliga lägen för laddning och fel.",
            "build.t7.problem":
                "Tredjeparts-API:er är långsamma eller nere, och en trasig widget förstör en i övrigt polerad sida.",
            "build.t7.approach":
                "Geolocation matar OpenWeather-API:et, med egna lägen för laddning och fel och städade stadsnamn.",
            "build.t7.tradeoff":
                "Det kräver platsbehörighet och en API-nyckel, men gör en statisk sidfot levande.",
            "build.tag.problem": "Problem",
            "build.tag.approach": "Tillvägagångssätt",
            "build.tag.tradeoff": "Avvägning",
            "build.demo.apiRun": "Testa",
            "build.demo.apiLoading": "Kontaktar vädertjänsten...",
            "build.demo.apiSuccess": "Live-data:",
            "build.demo.apiError":
                "Tjänsten är otillgänglig - visar en säker fallback.",
        },
    };

    function applyLanguage(lang) {
        const dict = translations[lang] || translations.en;
        document.documentElement.setAttribute("lang", lang);

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const value = dict[el.getAttribute("data-i18n")];
            if (value !== undefined) el.textContent = value;
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const value = dict[el.getAttribute("data-i18n-html")];
            if (value !== undefined) el.innerHTML = value;
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const value = dict[el.getAttribute("data-i18n-placeholder")];
            if (value !== undefined) el.setAttribute("placeholder", value);
        });

        document.querySelectorAll("[data-i18n-title]").forEach((el) => {
            const value = dict[el.getAttribute("data-i18n-title")];
            if (value !== undefined) el.setAttribute("title", value);
        });

        const enOption = langToggle.querySelector(".lang-en");
        const svOption = langToggle.querySelector(".lang-sv");
        enOption.classList.toggle("active", lang === "en");
        svOption.classList.toggle("active", lang === "sv");

        localStorage.setItem("lang", lang);
        equalizeProjectCards();
    }

    langToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("lang");
        applyLanguage(current === "sv" ? "en" : "sv");
    });

    applyLanguage(document.documentElement.getAttribute("lang") || "en");

    // ----------MOBILE NAV (hamburger accessibility)----------
    const navToggle = document.getElementById("navToggle");
    const primaryMenu = document.getElementById("primaryMenu");

    function closeMobileMenu() {
        if (!navToggle || !navToggle.checked) return;
        navToggle.checked = false;
        navToggle.setAttribute("aria-expanded", "false");
    }

    if (navToggle && primaryMenu) {
        navToggle.addEventListener("change", () => {
            navToggle.setAttribute("aria-expanded", String(navToggle.checked));
        });
        primaryMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });
    }

    const modal = document.getElementById("contactModal");
    const openButton = document.getElementById("openContact");
    const closeButton = document.querySelector(".close-btn");
    const modalContent = document.querySelector(".modal-content");
    let lastFocusedElement = null;

    function getFocusableElements(container) {
        const selector =
            'a[href], button:not([disabled]), input:not([disabled]), ' +
            'textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
        return Array.from(container.querySelectorAll(selector)).filter(
            (element) =>
                element.offsetWidth > 0 ||
                element.offsetHeight > 0 ||
                element === document.activeElement
        );
    }

    function openModal() {
        lastFocusedElement =
            document.activeElement && document.activeElement !== document.body
                ? document.activeElement
                : openButton;
        modal.classList.add("active");
        modal.removeAttribute("aria-hidden");
        document.body.style.overflow = "hidden";
        const focusable = getFocusableElements(modalContent);
        if (focusable.length) focusable[0].focus();
    }

    function closeModal() {
        if (!modal.classList.contains("active")) return;
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    }

    openButton.addEventListener("click", openModal);
    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (!modal.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeModal();
            return;
        }

        if (event.key === "Tab") {
            const focusable = getFocusableElements(modalContent);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });


    // ----------CONTACT FORM (client-side validation + notification)----------
    const contactForm = document.getElementById("contactForm");

    function t(key) {
        const lang = document.documentElement.getAttribute("lang") || "en";
        const dict = translations[lang] || translations.en;
        return dict[key] !== undefined ? dict[key] : key;
    }

    function showAlert(icon, title, body) {
        if (typeof Swal !== "undefined") {
            Swal.fire({
                icon: icon,
                title: title,
                html: body,
                confirmButtonColor: "#0585ca",
            });
        } else {
            alert(title + "\n\n" + body.replace(/<[^>]+>/g, ""));
        }
    }

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.elements["name"].value.trim();
        const email = contactForm.elements["formEmail"].value.trim();
        const subject = contactForm.elements["subject"].value.trim();
        const message = contactForm.elements["textarea"].value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const errors = [];
        if (!name) errors.push(t("form.err.name"));
        else if (/\d/.test(name)) errors.push(t("form.err.nameDigits"));
        if (!email) errors.push(t("form.err.email"));
        else if (!emailRegex.test(email)) errors.push(t("form.err.emailInvalid"));
        if (!subject) errors.push(t("form.err.subject"));
        if (!message) errors.push(t("form.err.message"));

        if (errors.length > 0) {
            const list =
                "<ul style='text-align:left;margin:0;padding-left:1.2rem'>" +
                errors.map((msg) => "<li>" + msg + "</li>").join("") +
                "</ul>";
            showAlert("error", t("form.err.title"), list);
            return;
        }

        const submitButton = contactForm.querySelector(".submit-btn");
        submitButton.disabled = true;

        fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { Accept: "application/json" },
        })
            .then((response) => {
                if (!response.ok) throw new Error("Request failed");
                showAlert(
                    "success",
                    t("form.success.title"),
                    t("form.success.text")
                );
                contactForm.reset();
                resetTopic();
                closeModal();
            })
            .catch(() => {
                showAlert("error", t("form.error.title"), t("form.error.text"));
            })
            .finally(() => {
                submitButton.disabled = false;
            });
    });


    // ----------CONTACT FORM TOPIC (form restyles per topic)----------
    const topicPicker = document.getElementById("topicPicker");
    const topicValue = document.getElementById("topicValue");

    topicPicker.addEventListener("click", (e) => {
        const chip = e.target.closest(".topic-chip");
        if (!chip) return;
        topicPicker.querySelectorAll(".topic-chip").forEach((c) => {
            c.classList.remove("active");
            c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        const topic = chip.dataset.topic;
        modalContent.dataset.topic = topic;
        topicValue.value = topic;
    });

    function resetTopic() {
        modalContent.dataset.topic = "general";
        topicValue.value = "general";
        topicPicker.querySelectorAll(".topic-chip").forEach((c) => {
            const isGeneral = c.dataset.topic === "general";
            c.classList.toggle("active", isGeneral);
            c.setAttribute("aria-pressed", String(isGeneral));
        });
    }


    // ----------PROJECT FILTERS----------
    const filterLogos = document.querySelectorAll(".project-logos[data-filter]");
    const projectCards = document.querySelectorAll(".project-card");
    const activeFilters = new Set();

    function applyProjectFilter() {
        projectCards.forEach((card) => {
            if (activeFilters.size === 0) {
                card.style.display = "";
                return;
            }
            const techs = (card.dataset.tech || "").split(/\s+/).filter(Boolean);
            const matches = techs.some((tech) => activeFilters.has(tech));
            card.style.display = matches ? "" : "none";
        });
        equalizeProjectCards();
    }

    // Keep every project card the same height, regardless of how many tech
    // tags or how much description text each card has.
    function equalizeProjectCards() {
        const cards = Array.from(document.querySelectorAll(".project-card"));
        if (!cards.length) return;

        cards.forEach((card) => {
            card.style.minHeight = "";
        });

        const visibleCards = cards.filter((card) => card.offsetParent !== null);
        if (visibleCards.length < 2) return;

        let tallest = 0;
        visibleCards.forEach((card) => {
            tallest = Math.max(tallest, card.getBoundingClientRect().height);
        });
        visibleCards.forEach((card) => {
            card.style.minHeight = tallest + "px";
        });
    }

    equalizeProjectCards();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            equalizeProjectCards();
            measureSections();
            updateScrollUI();
        });
    }

    filterLogos.forEach((logo) => {
        logo.addEventListener("click", () => {
            const tech = logo.dataset.filter;
            if (activeFilters.has(tech)) {
                activeFilters.delete(tech);
                logo.classList.remove("active");
            } else {
                activeFilters.add(tech);
                logo.classList.add("active");
            }
            applyProjectFilter();
        });
    });


    // ----------SCROLL NAVIGATION (arrows, dots, progress, scrollspy)----------
    const sectionLinks = Array.from(
        document.querySelectorAll('.menu-items a[href^="#"]')
    );
    const sections = sectionLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const navbar = document.querySelector(".navbar");
    const scrollProgress = document.getElementById("scrollProgress");
    const scrollPrev = document.getElementById("scrollPrev");
    const scrollNext = document.getElementById("scrollNext");
    const sectionNavDots = document.getElementById("sectionNavDots");

    let navOffset = 72;

    sections.forEach((section, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "section-nav-dot";
        const label = sectionLinks[index].textContent.trim();
        dot.setAttribute("aria-label", "Go to " + label);
        dot.addEventListener("click", () => scrollToSection(index));
        sectionNavDots.appendChild(dot);
    });
    const dots = Array.from(sectionNavDots.children);

    let sectionOffsets = [];

    function measureSections() {
        const value = parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue(
                "--nav-height"
            )
        );
        if (!Number.isNaN(value)) navOffset = value;
        sectionOffsets = sections.map(
            (section) => section.getBoundingClientRect().top + window.pageYOffset
        );
    }

    function scrollToSection(index) {
        if (index < 0 || index >= sections.length) return;
        const top = (sectionOffsets[index] || 0) - navOffset;
        window.scrollTo({ top: top, behavior: "smooth" });
    }

    function currentSectionIndex() {
        const marker = window.pageYOffset + navOffset + 40;
        let index = 0;
        for (let i = 0; i < sectionOffsets.length; i++) {
            if (sectionOffsets[i] <= marker) index = i;
        }
        return index;
    }

    function updateScrollUI() {
        const index = currentSectionIndex();

        dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
        sectionLinks.forEach((link, i) =>
            link.classList.toggle("active-link", i === index)
        );

        scrollPrev.disabled = index <= 0;
        scrollNext.disabled = index >= sections.length - 1;

        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;
        const progress =
            scrollable > 0 ? (window.pageYOffset / scrollable) * 100 : 0;
        scrollProgress.style.width = progress + "%";

        navbar.classList.toggle("scrolled", window.pageYOffset > 10);
    }

    scrollPrev.addEventListener("click", () =>
        scrollToSection(currentSectionIndex() - 1)
    );
    scrollNext.addEventListener("click", () =>
        scrollToSection(currentSectionIndex() + 1)
    );

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("resize", () => {
        equalizeProjectCards();
        measureSections();
        updateScrollUI();
    });
    window.addEventListener("load", () => {
        equalizeProjectCards();
        measureSections();
        updateScrollUI();
    });

    const navLogo = document.querySelector(".logo");
    const navLogoMobile = document.querySelector(".logoMobile");
    [navLogo, navLogoMobile].forEach((element) => {
        if (!element) return;
        element.addEventListener("click", () => {
            closeMobileMenu();
            scrollToSection(0);
        });
    });

    measureSections();
    updateScrollUI();


    // ----------BEHIND THE BUILD (tabs + live demos)----------
    const buildTablist = document.querySelector(".build-tabs");

    if (buildTablist) {
        const buildTabs = Array.from(
            buildTablist.querySelectorAll(".build-tab")
        );
        const buildPanels = buildTabs.map((tab) =>
            document.getElementById(tab.getAttribute("aria-controls"))
        );

        function selectBuildTab(index, focus) {
            buildTabs.forEach((tab, i) => {
                const selected = i === index;
                tab.setAttribute("aria-selected", String(selected));
                tab.tabIndex = selected ? 0 : -1;
                if (buildPanels[i]) buildPanels[i].hidden = !selected;
            });
            if (focus) buildTabs[index].focus();
        }

        buildTabs.forEach((tab, i) => {
            tab.addEventListener("click", () => selectBuildTab(i, false));
            tab.addEventListener("keydown", (event) => {
                let target = null;
                if (event.key === "ArrowRight") {
                    target = (i + 1) % buildTabs.length;
                } else if (event.key === "ArrowLeft") {
                    target = (i - 1 + buildTabs.length) % buildTabs.length;
                } else if (event.key === "Home") {
                    target = 0;
                } else if (event.key === "End") {
                    target = buildTabs.length - 1;
                }
                if (target !== null) {
                    event.preventDefault();
                    selectBuildTab(target, true);
                }
            });
        });

        // Live API call with loading, success and error states.
        const apiRunBtn = document.getElementById("buildApiRun");
        const apiStatus = document.getElementById("buildApiStatus");

        function setApiStatus(state, text) {
            if (!apiStatus) return;
            apiStatus.className = "build-demo-status " + state;
            apiStatus.textContent = text;
        }

        if (apiRunBtn) {
            apiRunBtn.addEventListener("click", () => {
                const key = window.WEATHER_API_KEY;
                if (!key) {
                    setApiStatus("error", t("build.demo.apiError"));
                    return;
                }
                setApiStatus("loading", t("build.demo.apiLoading"));
                apiRunBtn.disabled = true;

                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 8000);

                fetch(
                    "https://api.openweathermap.org/data/2.5/weather?q=Gothenburg&appid=" +
                        encodeURIComponent(key) +
                        "&units=metric",
                    { signal: controller.signal }
                )
                    .then((res) => {
                        if (!res.ok) throw new Error("HTTP " + res.status);
                        return res.json();
                    })
                    .then((data) => {
                        const celsius = Math.round(data.main.temp);
                        const place = data.name.replace(
                            /\s*(municipality|kommun)\s*/i,
                            ""
                        );
                        setApiStatus(
                            "success",
                            t("build.demo.apiSuccess") +
                                " " +
                                celsius +
                                "°C, " +
                                place
                        );
                    })
                    .catch(() => {
                        setApiStatus("error", t("build.demo.apiError"));
                    })
                    .finally(() => {
                        clearTimeout(timeout);
                        apiRunBtn.disabled = false;
                    });
            });
        }
    }


    // ----------WEATHER----------
    const widget = document.getElementById("weatherWidget");
    const icon = document.getElementById("weatherIcon");
    const temp = document.getElementById("weatherTemp");
    const city = document.getElementById("weatherCity");
    const weatherApiKey = window.WEATHER_API_KEY;
    const WEATHER_TIMEOUT_MS = 8000;

    function showWeatherError() {
        widget.classList.remove("loading");
        widget.classList.add("error");
    }

    if (!weatherApiKey || !navigator.geolocation) {
        showWeatherError();
        return;
    }

    widget.classList.add("loading");

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const controller = new AbortController();
            const timeout = setTimeout(
                () => controller.abort(),
                WEATHER_TIMEOUT_MS
            );

            fetch(
                "https://api.openweathermap.org/data/2.5/weather?lat=" +
                    lat +
                    "&lon=" +
                    lon +
                    "&appid=" +
                    encodeURIComponent(weatherApiKey) +
                    "&units=metric",
                { signal: controller.signal }
            )
                .then(function (res) {
                    if (!res.ok) throw new Error("HTTP " + res.status);
                    return res.json();
                })
                .then(function (data) {
                    const weatherCode = data.weather[0].icon;
                    const celsius = Math.round(data.main.temp);
                    icon.src =
                        "https://openweathermap.org/img/wn/" +
                        weatherCode +
                        "@2x.png";
                    icon.alt =
                        data.weather[0].description || "Current weather";
                    temp.textContent = celsius + "°C";
                    city.textContent = data.name.replace(
                        /\s*(municipality|kommun)\s*/i,
                        ""
                    );

                    widget.classList.remove("loading");
                })
                .catch(showWeatherError)
                .finally(function () {
                    clearTimeout(timeout);
                });
        },
        showWeatherError
    );
});
