/* =========================================
   ARCADIA UNICT - JAVASCRIPT
========================================= */


/* =========================================
   MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Chiudi menu" : "Apri menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Apri menu");
            menuToggle.textContent = "☰";

        });

    });

}


/* =========================================
   ANNO AUTOMATICO
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   ANIMAZIONI ALLO SCORRIMENTO
========================================= */

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    sections.forEach(section => {

        section.classList.add("reveal");
        observer.observe(section);

    });

}


/* =========================================
   ARCADIA - ARCHIVIO AUTOMATICO NEWS
========================================= */

async function caricaNews() {

    const contenitore = document.getElementById("news-container");

    if (!contenitore) return;

    try {

        const risposta = await fetch("./data/news.json");

        if (!risposta.ok) {
            throw new Error("Impossibile caricare le notizie");
        }

        const news = await risposta.json();

        if (!Array.isArray(news)) {
            throw new Error("Formato archivio News non valido");
        }

        // Ordinamento dalla più recente alla più vecchia

        news.sort((a, b) => {

            return new Date(b.publishedAt) - new Date(a.publishedAt);

        });

        // Formattazione italiana con fuso orario di Roma

        const formatter = new Intl.DateTimeFormat("it-IT", {

            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Rome"

        });

        contenitore.innerHTML = "";

        if (news.length === 0) {

            contenitore.textContent =
                "Non ci sono ancora notizie pubblicate.";

            return;

        }

        news.forEach(n => {

            const dataPubblicazione = new Date(n.publishedAt);

            if (
                !n.publishedAt ||
                Number.isNaN(dataPubblicazione.getTime())
            ) {
                return;
            }

            const scheda = document.createElement("article");

            scheda.className = "news-card";

            // Data e ora

            const dataElemento = document.createElement("span");

            dataElemento.className = "news-date";

            dataElemento.textContent =
                formatter.format(dataPubblicazione).toUpperCase();

            // Categoria

            const categoria = document.createElement("div");

            categoria.className = "news-category";

            categoria.textContent = n.category || "ARCADIA";

            // Titolo

            const titolo = document.createElement("h3");

            titolo.textContent = n.title || "Senza titolo";

            // Descrizione

            const descrizione = document.createElement("p");

            descrizione.textContent = n.description || "";

            // Inserimento nella scheda

            scheda.append(
                dataElemento,
                categoria,
                titolo,
                descrizione
            );

            contenitore.appendChild(scheda);

        });

    } catch (errore) {

        console.error("Errore archivio News:", errore);

        contenitore.textContent =
            "Non è stato possibile caricare le notizie. Riprova più tardi.";

    }

}


// Avvio archivio News

document.addEventListener("DOMContentLoaded", caricaNews);