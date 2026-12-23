const drinks = [
    {
        name: "Taho Latte",
        image: "assets/taho-latte.png",
        description: "A signature sip inspired by a familiar Filipino merienda favorite."
    },
    {
        name: "Matcha Latte",
        image: "assets/matcha-latte.png",
        description: "Earthy matcha and creamy milk come together for a mellow break."
    },
    {
        name: "Spanish Latte",
        image: "assets/spanish-latte.png",
        description: "A rich espresso favorite balanced with sweet, creamy milk."
    }
];

const drinkImage = document.getElementById("product-image");
const drinkName = document.getElementById("drink-name");
const drinkDescription = document.getElementById("drink-description");
const drinkCount = document.getElementById("drink-count");
const marqueeText = document.querySelectorAll(".marquee-text");
let currentDrink = 0;

function showDrink(index) {
    if (!drinkImage) return;

    currentDrink = (index + drinks.length) % drinks.length;
    const drink = drinks[currentDrink];
    drinkImage.src = drink.image;
    drinkImage.alt = drink.name;

    if (drinkName) drinkName.textContent = drink.name;
    if (drinkDescription) drinkDescription.textContent = drink.description;
    if (drinkCount) {
        drinkCount.textContent = `${String(currentDrink + 1).padStart(2, "0")} / ${String(drinks.length).padStart(2, "0")}`;
    }
    marqueeText.forEach((span) => {
        span.textContent = `${drink.name.toUpperCase()} · ${drink.name.toUpperCase()} · ${drink.name.toUpperCase()} · `;
    });
}

const previousDrink = document.getElementById("btn-pan-lt");
const nextDrink = document.getElementById("btn-pan-rt");

if (drinkImage) {
    showDrink(0);
    previousDrink?.addEventListener("click", () => showDrink(currentDrink - 1));
    nextDrink?.addEventListener("click", () => showDrink(currentDrink + 1));
}

document.querySelectorAll("#current-year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
});

function prepareEmail(form, statusElement, subject, fields) {
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const message = fields
            .map(([label, key]) => `${label}: ${formData.get(key)}`)
            .join("\n");
        const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

        if (statusElement) {
            statusElement.textContent = "Your email app should open with the inquiry ready. Add the Tara Kape email address before sending.";
        }
        window.location.href = mailto;
    });
}

prepareEmail(
    document.getElementById("contact-form"),
    document.getElementById("contact-status"),
    "Tara Kape inquiry",
    [["Name", "name"], ["Email", "email"], ["Message", "message"]]
);

prepareEmail(
    document.getElementById("franchise-form"),
    document.getElementById("franchise-status"),
    "Tara Kape franchise inquiry",
    [["Name", "name"], ["Email", "email"], ["Preferred area", "location"], ["Message", "message"]]
);
