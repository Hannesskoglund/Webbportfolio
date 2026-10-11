document.addEventListener("DOMContentLoaded", () => {
    // ----------THEME (dark/light)----------
    const themeToggle = document.getElementById("themeToggle");
    const langToggle = document.getElementById("langToggle");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }

    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "light" ? "dark" : "light");
    });

    // ----------LANGUAGE (sv/en)----------
    const translations = {
        en: {
            "nav.home": "Home",
            "nav.about": "About",
            "nav.knowledge": "Knowledge",
            "nav.projects": "Projects",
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
            "project.tbc.title": "To be continued...",
            "project.tbc.p":
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum fugiat optio earum eaque necessitatibus nobis!",
            "testimonial.title": "What People Say",
            "quote.sam":
                '"Hannes is a driven and curious developer. In a short time he shows signs of good problem-solving skills and understanding of code"',
            "role.sam": "Fullstack Developer Svenska Spel",
            "quote.alec":
                '"Hannes is an ever curious, thoughtful and adaptive person. He always tries to improve upon his last work, even when such improvements will be difficult. He\'s a fast learner, and is never afraid to ask clarifying questions if, and when they are needed."',
            "role.alec": "Fullstack Trainee YH Akademin",
            "quote.richard": '"Bugger off och bli programmerare!!."',
            "role.richard": "Educator Systementor",
            "quote.crud":
                '"Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, tempore."',
            "role.crud": "Crud Master",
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
        },
        sv: {
            "nav.home": "Hem",
            "nav.about": "Om mig",
            "nav.knowledge": "Kunskap",
            "nav.projects": "Projekt",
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
            "project.tbc.title": "Fortsättning följer...",
            "project.tbc.p":
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum fugiat optio earum eaque necessitatibus nobis!",
            "testimonial.title": "Vad folk säger",
            "quote.sam":
                '"Hannes är en driven och nyfiken utvecklare. På kort tid visar han prov på god problemlösningsförmåga och förståelse för kod."',
            "role.sam": "Fullstackutvecklare Svenska Spel",
            "quote.alec":
                '"Hannes är en ständigt nyfiken, eftertänksam och anpassningsbar person. Han försöker alltid förbättra sitt senaste arbete, även när sådana förbättringar är svåra. Han är en snabb inlärare och är aldrig rädd för att ställa klargörande frågor när de behövs."',
            "role.alec": "Fullstack Trainee YH Akademin",
            "quote.richard": '"Bugger off och bli programmerare!!."',
            "role.richard": "Utbildare Systementor",
            "quote.crud":
                '"Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, tempore."',
            "role.crud": "Crud Master",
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
    }

    langToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("lang");
        applyLanguage(current === "sv" ? "en" : "sv");
    });

    applyLanguage(document.documentElement.getAttribute("lang") || "en");

    const modal = document.getElementById("contactModal");
    const openButton = document.getElementById("openContact");
    const closeButton = document.querySelector(".close-btn");


    openButton.addEventListener("click", () => {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });


    closeButton.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    });


    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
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
                modal.classList.remove("active");
                document.body.style.overflow = "";
            })
            .catch(() => {
                showAlert("error", t("form.error.title"), t("form.error.text"));
            })
            .finally(() => {
                submitButton.disabled = false;
            });
    });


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


    // ----------WEATHER---------- 
    const widget = document.getElementById('weatherWidget');
    const icon = document.getElementById('weatherIcon');
    const temp = document.getElementById('weatherTemp');
    const city = document.getElementById('weatherCity');

    widget.classList.add('loading');

    if (!navigator.geolocation) {
        widget.classList.add('error');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const apiKey = '2e9597cf8f66204efc94ce1f3bfd5b27';

            fetch('https://api.openweathermap.org/data/2.5/weather?lat=' + lat + '&lon=' + lon + '&appid=' + apiKey + '&units=metric')
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    const weatherCode = data.weather[0].icon;
                    const celsius = Math.round(data.main.temp);
                    icon.src = 'https://openweathermap.org/img/wn/' + weatherCode + '@2x.png';
                    temp.textContent = celsius + '°C';
                    city.textContent = data.name.replace(/\s*(municipality|kommun)\s*/i, '');

                    widget.classList.remove('loading');
                })
                .catch(function () {
                    widget.classList.add('error');
                });
        },
        function () {
            widget.classList.add('error');
        }
    );
});
