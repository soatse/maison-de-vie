// Menu Burger (Responsive)
document.querySelector('.burger').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Verset du jour aléatoire
const verses = [
    "Car Dieu a tant aimé le monde qu'il a donné son Fils unique... - Jean 3:16",
    "Je puis tout par celui qui me fortifie. - Philippiens 4:13",
    "Confie-toi en l'Éternel de tout ton cœur. - Proverbes 3:5",
    "Venez à moi, vous tous qui êtes fatigués... - Matthieu 11:28"
];

document.getElementById('daily-verse').textContent = verses[Math.floor(Math.random() * verses.length)];

// Formulaire de neuvaine
document.getElementById('novena-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Votre demande de neuvaine a été envoyée. Nous prions pour vous !');
    e.target.reset();
});
