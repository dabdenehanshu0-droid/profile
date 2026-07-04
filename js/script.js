/*==========================================================================
  PORTFOLIO INTERACTIVE LOGIC
  Author: Antigravity Code Assistant
  Target: Nehanshu Dabde | AI & ML Engineer | Full Stack Developer
==========================================================================*/

// --- Typing Effect ---
const typingElement = document.getElementById("typing");
if (typingElement) {
    const texts = ["AI & ML Engineer", "Full Stack Developer", "Python Developer", "Django Expert"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";

    function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];
        letter = currentText.slice(0, ++index);
        typingElement.innerHTML = letter;
        if (letter.length === currentText.length) {
            count++;
            index = 0;
            setTimeout(type, 2000);
        } else {
            setTimeout(type, 150);
        }
    }
    
    window.addEventListener("load", type);
}

// --- Cyber Loader Fadeout ---
window.addEventListener("load", function() {
    const loader = document.querySelector(".loader");
    if (loader) {
        loader.style.opacity = 0;
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});

// --- Mobile Navigation Menu Toggle ---
const menuBtn = document.querySelector(".menu");
const navUl = document.querySelector("nav ul");
if (menuBtn && navUl) {
    menuBtn.addEventListener("click", () => {
        navUl.classList.toggle("active");
        const icon = menuBtn.querySelector("i");
        if (icon) {
            if (navUl.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-xmark");
            } else {
                icon.classList.replace("fa-xmark", "fa-bars");
            }
        }
    });
}

// --- Dynamic Project Filtering ---
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

// --- Contact Form Submission Handling ---
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        formStatus.style.display = "block";
        formStatus.style.color = "var(--accent-cyan)";
        formStatus.textContent = "Sending your message...";
        
        // Mock feedback loop
        setTimeout(() => {
            formStatus.style.color = "#10b981"; // Success Emerald
            formStatus.textContent = "Thank you! Your message has been sent successfully.";
            contactForm.reset();
            
            setTimeout(() => {
                formStatus.style.display = "none";
            }, 5000);
        }, 1200);
    });
}

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll(".card, .aboutHome, .stats div, .timeline-content");
if (revealElements.length > 0) {
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };
    
    // Set initial animation properties
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });
    
    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);
}
