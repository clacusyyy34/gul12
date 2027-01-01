const challenges = [
    { text: "Построй секретную базу под землёй", category: "Minecraft", rarity: "Обычное" },
    { text: "Победи дракона без алмазной брони", category: "Minecraft", rarity: "Легендарное" },
    { text: "Построй дом только из одного материала", category: "Minecraft", rarity: "Редкое" },
    { text: "Создай огромный замок в Minecraft", category: "Minecraft", rarity: "Редкое" },
    { text: "Выиграй матч на случайном герое", category: "Dota 2", rarity: "Редкое" },
    { text: "Сыграй на герое, которого давно не выбирал", category: "Dota 2", rarity: "Обычное" },
    { text: "Попробуй новую для себя роль", category: "Dota 2", rarity: "Легендарное" },
    { text: "Создай собственный сайт за 15 минут", category: "Программирование", rarity: "Легендарное" },
    { text: "Придумай название для собственного бренда", category: "Творчество", rarity: "Обычное" },
    { text: "Создай необычный мем", category: "Творчество", rarity: "Редкое" },
    { text: "Придумай идею для мобильного приложения", category: "Программирование", rarity: "Редкое" },
    { text: "Построй огромную башню в Minecraft", category: "Minecraft", rarity: "Обычное" }
];

const generateButton = document.getElementById("generate");
const copyButton = document.getElementById("copy");
const result = document.getElementById("result");
const rarity = document.getElementById("rarity");
const category = document.getElementById("category");
const challengeCategory = document.getElementById("challenge-category");

let currentChallenge = null;

function generateChallenge() {
    const selectedCategory = category.value;
    const available = challenges.filter(item =>
        selectedCategory === "all" || item.category === selectedCategory
    );

    if (!available.length) {
        result.textContent = "Нет заданий в этой категории!";
        return;
    }

    let next;
    do {
        next = available[Math.floor(Math.random() * available.length)];
    } while (available.length > 1 && next === currentChallenge);

    currentChallenge = next;
    result.classList.remove("show");
    void result.offsetWidth;

    result.textContent = next.text;
    rarity.textContent = next.rarity.toUpperCase();
    rarity.className = "rarity " + next.rarity.toLowerCase();
    challengeCategory.textContent = next.category.toUpperCase();
    result.classList.add("show");
}

async function copyChallenge() {
    if (!currentChallenge) {
        copyButton.textContent = "СНАЧАЛА ПОЛУЧИ ЗАДАНИЕ";
        setTimeout(() => {
            copyButton.textContent = "КОПИРОВАТЬ ИСПЫТАНИЕ";
        }, 1800);
        return;
    }

    try {
        await navigator.clipboard.writeText(currentChallenge.text);
        copyButton.textContent = "СКОПИРОВАНО ✓";
    } catch (error) {
        copyButton.textContent = "НЕ УДАЛОСЬ СКОПИРОВАТЬ";
    }

    setTimeout(() => {
        copyButton.textContent = "КОПИРОВАТЬ ИСПЫТАНИЕ";
    }, 1800);
}

generateButton.addEventListener("click", generateChallenge);
copyButton.addEventListener("click", copyChallenge);
