gsap.registerPlugin(ScrollTrigger);

// 1. LOADER & INITIALIZATION
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const bar = document.getElementById('loader-bar');
    
    let width = 0;
    const interval = setInterval(() => {
        width += Math.random() * 25;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('opacity-0', 'pointer-events-none');
                
                // Start all systems
                initPortfolioAnimations();
                initMatrix(); 
                initBackToTop();
                setupCodeScroll();
                setupContextMenu();
            }, 500);
        }
        bar.style.width = width + '%';
    }, 100);
});

// 2. MAIN ANIMATIONS (Text Reveals & Parallax)
function initPortfolioAnimations() {
    const sections = gsap.utils.toArray("section");

    sections.forEach((section) => {
        const title = section.querySelector(".reveal-text");
        const sub = section.querySelector(".sub-text");

        if (title || sub) {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top 60%",
                    end: "bottom 20%",
                    toggleActions: "play reverse play reverse",
                }
            });

            if (title) {
                tl.fromTo(title, 
                    { y: 80, opacity: 0, skewY: 5 }, 
                    { y: 0, opacity: 1, skewY: 0, duration: 1, ease: "power4.out" }
                );
            }

            if (sub) {
                tl.fromTo(sub, 
                    { y: 30, opacity: 0 }, 
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 
                    "-=0.6"
                );
            }
        }

        const bg = section.querySelector(".parallax-bg");
        if (bg) {
            gsap.to(bg, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }
    });

    // Nav Scroll Spy
    const navLinks = document.querySelectorAll('.nav-link');
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: "top center",
            end: "bottom center",
            onEnter: () => updateNav(section.id),
            onEnterBack: () => updateNav(section.id)
        });
    });

    function updateNav(id) {
        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.style.color = isActive ? "#FFFFFF" : "rgba(255,255,255,0.4)";
            link.style.opacity = isActive ? "1" : "0.5";
        });
    }
}

// 3. MATRIX BACKGROUND (Dev Section)
function initMatrix() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}SIRALPHA";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff"; // Clean white matrix for Siralpha brand
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 45);
}

// 4. TERMINAL SCROLL (Web Section)
const setupCodeScroll = () => {
    const codeBg = document.getElementById('code-bg');
    if (!codeBg) return;

    const snippets = [
        "import agri_guard_ai as ag",
        "@app.route('/detect/seeds')",
        "def analyze_crop(img):",
        "    result = ag.predict(img)",
        "    return result.accuracy > 0.98",
        "",
        "// Siralpha Web Engine v2",
        "const UI = {",
        "    theme: 'noir',",
        "    motion: 'GSAP',",
        "    grid: '80px'",
        "}",
        "",
        "class Jarvis:",
        "    def speak(self, text):",
        "        engine.say(text)",
        "        engine.runAndWait()"
    ];

    codeBg.innerText = Array(15).fill(snippets.join('\n')).join('\n\n');

    let scrollPos = 0;
    const scroll = () => {
        scrollPos += 0.4;
        if (scrollPos >= codeBg.scrollHeight / 2) scrollPos = 0;
        codeBg.style.transform = `translateY(-${scrollPos}px)`;
        requestAnimationFrame(scroll);
    };
    scroll();
};

// 5. CONTEXT MENU
const setupContextMenu = () => {
    const menu = document.getElementById('custom-menu');
    if (!menu) return;

    window.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        menu.classList.remove('hidden');
        
        // Position Menu
        let posX = e.clientX;
        let posY = e.clientY;
        if (posX + 250 > window.innerWidth) posX -= 250;
        if (posY + 150 > window.innerHeight) posY -= 150;

        menu.style.left = `${posX}px`;
        menu.style.top = `${posY}px`;
        
        gsap.to(menu, { opacity: 1, scale: 1, duration: 0.3, pointerEvents: "auto", ease: "back.out(1.7)" });
    });

    window.addEventListener('click', () => {
        gsap.to(menu, { 
            opacity: 0, 
            scale: 0.9, 
            duration: 0.2, 
            pointerEvents: "none",
            onComplete: () => menu.classList.add('hidden')
        });
    });
};

// 6. BACK TO TOP
function initBackToTop() {
    const btt = document.getElementById('backToTop');
    if (!btt) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 800) {
            btt.classList.remove('opacity-0', 'translate-y-10');
            btt.classList.add('opacity-100', 'translate-y-0');
        } else {
            btt.classList.add('opacity-0', 'translate-y-10');
            btt.classList.remove('opacity-100', 'translate-y-0');
        }
    });

    btt.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 7. RESPONSIVE REFRESH
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});