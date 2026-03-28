// ================= SCROLL ANIMATION =================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));


// ================= TYPING EFFECT =================
const text = "Turning ideas into code—one clean solution at a time.";
let i = 0;

function type() {
    const el = document.getElementById("typing");
    if (!el) return;

    if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 40);
    }
}

window.addEventListener("load", type);


// ================= CURSOR GLOW =================
const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    if (!cursor) return;

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


// ================= SCROLL SPY =================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// ================= CONTACT FORM =================
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        status.innerText = "Message sent successfully!";
        form.reset();
    });
}


// ================= PARTICLES =================
if (typeof tsParticles !== "undefined") {
    tsParticles.load("particles", {
        particles: {
            number: { value: 70 },
            color: { value: "#00f0ff" },
            links: {
                enable: true,
                color: "#00f0ff",
                distance: 150,
                opacity: 0.3
            },
            move: {
                enable: true,
                speed: 1
            },
            size: { value: 2 }
        },
        background: {
            color: "transparent"
        }
    });
}