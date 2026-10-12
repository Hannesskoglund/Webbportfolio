document.addEventListener("DOMContentLoaded", () => {
    // ----------THEME (dark/light)----------
    const themeToggle = document.getElementById("themeToggle");
    const langToggle = document.getElementById("langToggle");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        window.dispatchEvent(new Event("themechange"));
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
            "nav.challenge": "Challenge",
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
            "form.topicLabel": "Topic",
            "topic.general": "General",
            "challenge.title": "Coding Challenges",
            "challenge.desc":
                "Pick a challenge, write your C# solution and hit Run. Your code is compiled and executed on the server through the Compiler Explorer API, so there is nothing to install.",
            "challenge.editorLabel": "Your solution",
            "challenge.run": "Run code",
            "challenge.reset": "Reset",
            "challenge.showSolution": "Show solution",
            "challenge.hideSolution": "Hide solution",
            "challenge.running": "Compiling and running your code...",
            "challenge.pass":
                "Correct! Your solution passes all the test cases.",
            "challenge.fail":
                "Not quite yet. Your output did not match the expected result.",
            "challenge.compileError": "Your code did not compile:",
            "challenge.expected": "Expected output:",
            "challenge.got": "Your output:",
            "challenge.noOutput": "(no output)",
            "challenge.serviceError":
                "The code service could not be reached right now. Please try again in a moment.",
            "challenge.timeout":
                "The code took too long to run. Please try a cleaner, smaller solution.",
        },
        sv: {
            "nav.home": "Hem",
            "nav.about": "Om mig",
            "nav.knowledge": "Kunskap",
            "nav.projects": "Projekt",
            "nav.challenge": "Utmaning",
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
            "form.topicLabel": "Kategori",
            "topic.general": "Allmänt",
            "challenge.title": "Kodutmaningar",
            "challenge.desc":
                "Välj en utmaning, skriv din C#-lösning och tryck på Kör. Din kod kompileras och körs på servern via Compiler Explorer-API:et, så du behöver inte installera något.",
            "challenge.editorLabel": "Din lösning",
            "challenge.run": "Kör koden",
            "challenge.reset": "Återställ",
            "challenge.showSolution": "Visa lösning",
            "challenge.hideSolution": "Dölj lösning",
            "challenge.running": "Kompilerar och kör din kod...",
            "challenge.pass": "Rätt! Din lösning klarar alla testfall.",
            "challenge.fail":
                "Inte riktigt än. Din utdata matchade inte det förväntade resultatet.",
            "challenge.compileError": "Din kod kompilerades inte:",
            "challenge.expected": "Förväntad utdata:",
            "challenge.got": "Din utdata:",
            "challenge.noOutput": "(ingen utdata)",
            "challenge.serviceError":
                "Kodtjänsten kunde inte nås just nu. Försök igen om en liten stund.",
            "challenge.timeout":
                "Koden tog för lång tid att köra. Försök med en enklare, mindre lösning.",
        },
    };

    let challengesReady = false;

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

        if (challengesReady) {
            updateChallengeLanguage();
        }

        localStorage.setItem("lang", lang);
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


    // ----------CODING CHALLENGES (write C#, run + check)----------
    const GODBOLT_ENDPOINT =
        "https://godbolt.org/api/compiler/dotnet80csharpcoreclr/compile";

    const challenges = [
        {
            name: { en: "1. Greet a user", sv: "1. Hälsa en användare" },
            prompt: {
                en: "Write a method that greets the user with Console.WriteLine(). The output must be: Hello, <name>!",
                sv: "Skriv en metod som hälsar på användaren med Console.WriteLine(). Utdata ska vara: Hello, <name>!",
            },
            starter: `using System;

public static class Solution
{
    public static void Greet(string name)
    {
        // TODO: print "Hello, <name>!"
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        Solution.Greet("World");
        Solution.Greet("Hannes");
    }
}`,
            expected: `Hello, World!
Hello, Hannes!`,
            solution: `using System;

public static class Solution
{
    public static void Greet(string name)
    {
        Console.WriteLine("Hello, " + name + "!");
    }
}`,
        },
        {
            name: { en: "2. Sum of two numbers", sv: "2. Summan av två tal" },
            prompt: {
                en: "Write a method that returns the sum of two integer parameters.",
                sv: "Skriv en metod som returnerar summan av två heltalsparametrar.",
            },
            starter: `using System;

public static class Solution
{
    public static int Sum(int a, int b)
    {
        // TODO: return the sum of a and b
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(Solution.Sum(2, 3));
        System.Console.WriteLine(Solution.Sum(-4, 10));
        System.Console.WriteLine(Solution.Sum(0, 0));
    }
}`,
            expected: `5
6
0`,
            solution: `using System;

public static class Solution
{
    public static int Sum(int a, int b)
    {
        return a + b;
    }
}`,
        },
        {
            name: { en: "3. Area of a circle", sv: "3. Area av en cirkel" },
            prompt: {
                en: "Write a method that returns the area of a circle given its radius, rounded to 2 decimals.",
                sv: "Skriv en metod som returnerar arean av en cirkel utifrån radien, avrundat till 2 decimaler.",
            },
            starter: `using System;

public static class Solution
{
    public static double CircleArea(double radius)
    {
        // TODO: return the area rounded to 2 decimals
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        var culture = System.Globalization.CultureInfo.InvariantCulture;
        System.Console.WriteLine(Solution.CircleArea(1).ToString("0.##", culture));
        System.Console.WriteLine(Solution.CircleArea(2.5).ToString("0.##", culture));
        System.Console.WriteLine(Solution.CircleArea(3).ToString("0.##", culture));
    }
}`,
            expected: `3.14
19.63
28.27`,
            solution: `using System;

public static class Solution
{
    public static double CircleArea(double radius)
    {
        return Math.Round(Math.PI * radius * radius, 2);
    }
}`,
        },
        {
            name: { en: "4. Even or odd", sv: "4. Jämnt eller udda" },
            prompt: {
                en: "Write a method that returns true if a number is even, otherwise false.",
                sv: "Skriv en metod som returnerar true om ett tal är jämnt, annars false.",
            },
            starter: `using System;

public static class Solution
{
    public static bool IsEven(int number)
    {
        // TODO: return true when number is even
        return false;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(Solution.IsEven(4));
        System.Console.WriteLine(Solution.IsEven(7));
        System.Console.WriteLine(Solution.IsEven(0));
    }
}`,
            expected: `True
False
True`,
            solution: `using System;

public static class Solution
{
    public static bool IsEven(int number)
    {
        return number % 2 == 0;
    }
}`,
        },
        {
            name: { en: "5. The larger number", sv: "5. Det största talet" },
            prompt: {
                en: "Write a method that returns the larger of two numbers.",
                sv: "Skriv en metod som returnerar det största av två tal.",
            },
            starter: `using System;

public static class Solution
{
    public static int Larger(int a, int b)
    {
        // TODO: return the larger number
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(Solution.Larger(3, 9));
        System.Console.WriteLine(Solution.Larger(15, 2));
        System.Console.WriteLine(Solution.Larger(7, 7));
    }
}`,
            expected: `9
15
7`,
            solution: `using System;

public static class Solution
{
    public static int Larger(int a, int b)
    {
        return a > b ? a : b;
    }
}`,
        },
        {
            name: { en: "6. Palindrome check", sv: "6. Palindromkontroll" },
            prompt: {
                en: "Write a method that checks if a word is a palindrome (reads the same forwards and backwards).",
                sv: "Skriv en metod som kontrollerar om ett ord är ett palindrom (läses likadant framifrån och bakifrån).",
            },
            starter: `using System;

public static class Solution
{
    public static bool IsPalindrome(string word)
    {
        // TODO: return true when the word is a palindrome
        return false;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(Solution.IsPalindrome("racecar"));
        System.Console.WriteLine(Solution.IsPalindrome("hello"));
        System.Console.WriteLine(Solution.IsPalindrome("level"));
    }
}`,
            expected: `True
False
True`,
            solution: `using System;

public static class Solution
{
    public static bool IsPalindrome(string word)
    {
        int i = 0;
        int j = word.Length - 1;
        while (i < j)
        {
            if (word[i] != word[j]) return false;
            i++;
            j--;
        }
        return true;
    }
}`,
        },
        {
            name: { en: "7. Sum of an array", sv: "7. Summan av en array" },
            prompt: {
                en: "Write a method that returns the sum of every number in an int array.",
                sv: "Skriv en metod som returnerar summan av alla tal i en int-array.",
            },
            starter: `using System;

public static class Solution
{
    public static int SumArray(int[] numbers)
    {
        // TODO: return the sum of all numbers
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(Solution.SumArray(new int[] { 1, 2, 3, 4 }));
        System.Console.WriteLine(Solution.SumArray(new int[] { }));
        System.Console.WriteLine(Solution.SumArray(new int[] { -1, 5, 2 }));
    }
}`,
            expected: `10
0
6`,
            solution: `using System;

public static class Solution
{
    public static int SumArray(int[] numbers)
    {
        int sum = 0;
        foreach (int number in numbers)
        {
            sum += number;
        }
        return sum;
    }
}`,
        },
        {
            name: { en: "8. Average of an array", sv: "8. Medelvärdet av en array" },
            prompt: {
                en: "Write a method that returns the average of an int array.",
                sv: "Skriv en metod som returnerar medelvärdet av en int-array.",
            },
            starter: `using System;

public static class Solution
{
    public static double Average(int[] numbers)
    {
        // TODO: return the average value
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        var culture = System.Globalization.CultureInfo.InvariantCulture;
        System.Console.WriteLine(Solution.Average(new int[] { 1, 2, 3, 4 }).ToString("0.##", culture));
        System.Console.WriteLine(Solution.Average(new int[] { 10, 20, 30 }).ToString("0.##", culture));
    }
}`,
            expected: `2.5
20`,
            solution: `using System;

public static class Solution
{
    public static double Average(int[] numbers)
    {
        if (numbers.Length == 0) return 0;
        double sum = 0;
        foreach (int number in numbers)
        {
            sum += number;
        }
        return sum / numbers.Length;
    }
}`,
        },
        {
            name: { en: "9. Sort an array", sv: "9. Sortera en array" },
            prompt: {
                en: "Write a method that returns the array sorted in ascending order.",
                sv: "Skriv en metod som returnerar arrayen sorterad i stigande ordning.",
            },
            starter: `using System;

public static class Solution
{
    public static int[] Sort(int[] numbers)
    {
        // TODO: return numbers sorted from smallest to largest
        return numbers;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        System.Console.WriteLine(string.Join(", ", Solution.Sort(new int[] { 5, 2, 9, 1 })));
        System.Console.WriteLine(string.Join(", ", Solution.Sort(new int[] { 3, 1, 2 })));
    }
}`,
            expected: `1, 2, 5, 9
1, 2, 3`,
            solution: `using System;

public static class Solution
{
    public static int[] Sort(int[] numbers)
    {
        int[] copy = (int[])numbers.Clone();
        Array.Sort(copy);
        return copy;
    }
}`,
        },
        {
            name: { en: "10. Power of a number", sv: "10. Potens av ett tal" },
            prompt: {
                en: "Write a method that returns a base number raised to an exponent.",
                sv: "Skriv en metod som returnerar ett bastal upphöjt till en exponent.",
            },
            starter: `using System;

public static class Solution
{
    public static double Power(double baseNumber, int exponent)
    {
        // TODO: return baseNumber raised to exponent
        return 0;
    }
}`,
            harness: `

public static class __Runner
{
    public static void Main()
    {
        var culture = System.Globalization.CultureInfo.InvariantCulture;
        System.Console.WriteLine(Solution.Power(2, 3).ToString("0.##", culture));
        System.Console.WriteLine(Solution.Power(5, 0).ToString("0.##", culture));
        System.Console.WriteLine(Solution.Power(2, 10).ToString("0.##", culture));
    }
}`,
            expected: `8
1
1024`,
            solution: `using System;

public static class Solution
{
    public static double Power(double baseNumber, int exponent)
    {
        return Math.Pow(baseNumber, exponent);
    }
}`,
        },
    ];

    const challengeList = document.getElementById("challengeList");
    const challengeName = document.getElementById("challengeName");
    const challengePrompt = document.getElementById("challengePrompt");
    const codeEditor = document.getElementById("codeEditor");
    const runCodeBtn = document.getElementById("runCode");
    const resetCodeBtn = document.getElementById("resetCode");
    const showSolutionBtn = document.getElementById("showSolution");
    const runOutput = document.getElementById("runOutput");
    const solutionBlock = document.getElementById("solutionBlock");

    let activeIndex = 0;

    function currentLang() {
        return document.documentElement.getAttribute("lang") || "en";
    }

    function renderChallengeList() {
        challengeList.innerHTML = "";
        challenges.forEach((challenge, index) => {
            const item = document.createElement("button");
            item.type = "button";
            item.className =
                "challenge-item" + (index === activeIndex ? " active" : "");
            item.textContent = challenge.name[currentLang()];
            item.addEventListener("click", () => loadChallenge(index));
            challengeList.appendChild(item);
        });
    }

    function updateChallengeLanguage() {
        renderChallengeList();
        const challenge = challenges[activeIndex];
        if (challenge) {
            challengeName.textContent = challenge.name[currentLang()];
            challengePrompt.textContent = challenge.prompt[currentLang()];
        }
        resetSolutionButton();
    }

    function resetSolutionButton() {
        showSolutionBtn.setAttribute("data-i18n", "challenge.showSolution");
        showSolutionBtn.textContent = t("challenge.showSolution");
    }

    function hideOutput() {
        runOutput.className = "run-output hidden";
        runOutput.textContent = "";
    }

    function showOutput(type, text) {
        runOutput.className = "run-output " + type;
        runOutput.textContent = text;
    }

    function loadChallenge(index) {
        activeIndex = index;
        const challenge = challenges[index];
        codeEditor.value = challenge.starter;
        challengeName.textContent = challenge.name[currentLang()];
        challengePrompt.textContent = challenge.prompt[currentLang()];
        solutionBlock.classList.add("hidden");
        solutionBlock.querySelector("code").textContent = "";
        resetSolutionButton();
        hideOutput();
        renderChallengeList();
    }

    function normalizeOutput(value) {
        return (value || "")
            .replace(/\r/g, "")
            .split("\n")
            .map((line) => line.replace(/\s+$/, ""))
            .join("\n")
            .trim();
    }

    const RUN_TIMEOUT_MS = 15000;
    const resultCache = new Map();

    async function executeCsharp(source) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), RUN_TIMEOUT_MS);
        let response;

        try {
            response = await fetch(GODBOLT_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    source: source,
                    lang: "csharp",
                    options: {
                        userArguments: "",
                        filters: { execute: true },
                        compilerOptions: { executorRequest: true },
                    },
                }),
                signal: controller.signal,
            });
        } finally {
            clearTimeout(timeout);
        }

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();
        const build = data.buildResult || {};
        const join = (parts) => (parts || []).map((part) => part.text).join("\n");
        const compileError = join(build.stderr);

        if (build.code !== 0) {
            return {
                compiled: false,
                error: compileError || "Compilation failed.",
            };
        }
        if (!data.didExecute) {
            return {
                compiled: false,
                error: compileError || "Execution failed.",
            };
        }
        return { compiled: true, stdout: join(data.stdout) };
    }

    function setRunning(isRunning) {
        runCodeBtn.disabled = isRunning;
        resetCodeBtn.disabled = isRunning;
        showSolutionBtn.disabled = isRunning;
    }

    async function runCurrentChallenge() {
        const challenge = challenges[activeIndex];
        const fullSource = codeEditor.value + "\n" + challenge.harness;
        const cacheKey = activeIndex + "::" + fullSource;
        setRunning(true);
        showOutput("info", t("challenge.running"));

        try {
            let result = resultCache.get(cacheKey);
            if (!result) {
                result = await executeCsharp(fullSource);
                resultCache.set(cacheKey, result);
            }
            if (!result.compiled) {
                showOutput(
                    "fail",
                    t("challenge.compileError") + "\n\n" + result.error.trim()
                );
            } else if (
                normalizeOutput(result.stdout) ===
                normalizeOutput(challenge.expected)
            ) {
                showOutput("pass", t("challenge.pass"));
            } else {
                showOutput(
                    "fail",
                    t("challenge.fail") +
                        "\n\n" +
                        t("challenge.expected") +
                        "\n" +
                        challenge.expected +
                        "\n\n" +
                        t("challenge.got") +
                        "\n" +
                        (result.stdout.trim() || t("challenge.noOutput"))
                );
            }
        } catch (error) {
            const key =
                error && error.name === "AbortError"
                    ? "challenge.timeout"
                    : "challenge.serviceError";
            showOutput("info", t(key));
        } finally {
            setRunning(false);
        }
    }

    runCodeBtn.addEventListener("click", runCurrentChallenge);

    resetCodeBtn.addEventListener("click", () => {
        codeEditor.value = challenges[activeIndex].starter;
        hideOutput();
    });

    showSolutionBtn.addEventListener("click", () => {
        const isHidden = solutionBlock.classList.toggle("hidden");
        if (!isHidden) {
            solutionBlock.querySelector("code").textContent =
                challenges[activeIndex].solution;
        }
        const key = isHidden
            ? "challenge.showSolution"
            : "challenge.hideSolution";
        showSolutionBtn.setAttribute("data-i18n", key);
        showSolutionBtn.textContent = t(key);
    });

    codeEditor.addEventListener("keydown", (event) => {
        if (event.key === "Tab") {
            event.preventDefault();
            const start = codeEditor.selectionStart;
            const end = codeEditor.selectionEnd;
            codeEditor.value =
                codeEditor.value.substring(0, start) +
                "    " +
                codeEditor.value.substring(end);
            codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
        }
    });

    loadChallenge(0);
    challengesReady = true;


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
        measureSections();
        updateScrollUI();
    });
    window.addEventListener("load", () => {
        measureSections();
        updateScrollUI();
    });

    // Re-measure after a theme switch so the arrow/dot anchors stay aligned
    window.addEventListener("themechange", () => {
        requestAnimationFrame(() => {
            measureSections();
            updateScrollUI();
        });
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
