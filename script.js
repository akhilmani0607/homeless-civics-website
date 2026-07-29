// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});



// Fade-in animation when scrolling

const elements = document.querySelectorAll(
    ".card, .feature, .highlight, .action-box, section h2, .opinion, .stat-banner"
);

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

elements.forEach(element => {
    element.classList.add("hidden");
    observer.observe(element);
});



// Change navbar when scrolling

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});



// Image loading animation

const images = document.querySelectorAll("img");

images.forEach(image => {
    image.style.opacity = "0";
    image.style.transition = "opacity 0.5s ease";

    image.addEventListener("load", () => {
        image.style.opacity = "1";
    });
});



// Animated statistic

const statNumber = document.querySelector(".stat-number");
let counterStarted = false;

if (statNumber) {
    const statObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterStarted) {
                    counterStarted = true;

                    let current = 0;
                    const target = Number(statNumber.dataset.target);

                    const counter = setInterval(() => {
                        current++;
                        statNumber.textContent = current;

                        if (current >= target) {
                            clearInterval(counter);
                        }
                    }, 20);
                }
            });
        },
        {
            threshold: 0.5
        }
    );

    statObserver.observe(statNumber);
}