// Gallery Images
const cards = document.querySelectorAll(".card");
const search = document.getElementById("search");
const buttons = document.querySelectorAll(".buttons button");

// Lightbox
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// Image List
const images = [];

cards.forEach((card, index) => {

    const img = card.querySelector("img");

    images.push(img.src);

    // Open Lightbox
    card.addEventListener("click", () => {

        currentIndex = index;

        lightbox.style.display = "flex";

        lightboxImg.src = images[currentIndex];

    });

});

// Close

closeBtn.onclick = () => {

    lightbox.style.display = "none";

}

// Next

nextBtn.onclick = () => {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    lightboxImg.src = images[currentIndex];

}

// Previous

prevBtn.onclick = () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    lightboxImg.src = images[currentIndex];

}

// ESC Close

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        lightbox.style.display = "none";

    }

    if (e.key === "ArrowRight") {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft") {

        prevBtn.click();

    }

});

// Search

search.addEventListener("keyup", () => {

    let value = search.value.toLowerCase();

    cards.forEach(card => {

        let text = card.querySelector("h3").innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

});

// Filter Buttons

buttons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".active").classList.remove("active");

        button.classList.add("active");

        let filter = button.dataset.filter;

        cards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else if (card.classList.contains(filter)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});