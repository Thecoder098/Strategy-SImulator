const seasons = {
2010: {

    "Red Bull": [
        "Sebastian Vettel",
        "Mark Webber"
    ],

    "McLaren": [
        "Lewis Hamilton",
        "Jenson Button"
    ],

    "Ferrari": [
        "Fernando Alonso",
        "Felipe Massa"
    ],

    "Mercedes": [
        "Michael Schumacher",
        "Nico Rosberg"
    ],

    "Renault": [
        "Robert Kubica",
        "Vitaly Petrov"
    ],

    "Williams": [
        "Rubens Barrichello",
        "Nico Hulkenberg"
    ],

    "Force India": [
        "Adrian Sutil",
        "Vitantonio Liuzzi"
    ],

    "Sauber": [
        "Kamui Kobayashi",
        "Pedro de la Rosa"
    ],

    "Toro Rosso": [
        "Sebastien Buemi",
        "Jaime Alguersuari"
    ],

    "Lotus": [
        "Jarno Trulli",
        "Heikki Kovalainen"
    ],

    "HRT": [
        "Karun Chandhok",
        "Bruno Senna"
    ],

    "Virgin": [
        "Timo Glock",
        "Lucas di Grassi"
    ]

},

    2026: {
        "McLaren": ["Lando Norris", "Oscar Piastri"],
        "Mercedes": ["George Russell", "Kimi Antonelli"],
        "Ferrari": ["Charles Leclerc", "Lewis Hamilton"],
        "Red Bull": ["Max Verstappen", "Isack Hadjar"],
        "Aston Martin": ["Fernando Alonso", "Lance Stroll"],
        "Williams": ["Carlos Sainz", "Alexander Albon"],
        "Racing Bulls": ["Liam Lawson", "Arvid Lindblad"],
        "Alpine": ["Pierre Gasly", "Franco Colapinto"],
        "Haas": ["Esteban Ocon", "Oliver Bearman"],
        "Audi": ["Nico Hulkenberg", "Gabriel Bortoleto"],
        "Cadillac": ["Sergio Perez", "Valtteri Bottas"]
    }

};
const teamRatings2010 = {
    "Red Bull": 98,
    "McLaren": 95,
    "Ferrari": 94,
    "Mercedes": 85,
    "Renault": 82,
    "Williams": 75,
    "Force India": 74,
    "Sauber": 70,
    "Toro Rosso": 65,
    "Lotus": 50,
    "HRT": 40,
    "Virgin": 40
};

const year = document.getElementById("year");
const team = document.getElementById("team");
const driver = document.getElementById("driver");

for (let y = 2010; y <= 2026; y++) {
    year.add(new Option(y, y));
}

function updateTeams() {

    const teams = Object.keys(seasons[year.value] || {});

    team.innerHTML = "";

    teams.forEach(t => {
        team.add(new Option(t, t));
    });

    updateDrivers();
}

function updateDrivers() {

    driver.innerHTML = "";

    const drivers =
        seasons[year.value]?.[team.value] || [];

    drivers.forEach(d => {
        driver.add(new Option(d, d));
    });
}

year.addEventListener("change", updateTeams);
team.addEventListener("change", updateDrivers);

document.getElementById("qualiBtn")
.addEventListener("click", () => {

    const position =
        Math.floor(Math.random() * 20) + 1;

    document.getElementById("qualiResult")
        .innerHTML =
        `<strong>Qualified P${position}</strong>`;
});

let championship = {};

document.getElementById("simulateBtn")
.addEventListener("click", () => {

    const score =
        Math.floor(Math.random() * 100) + 1;

    const finish =
        Math.max(1, 20 - Math.floor(score / 5));

    const safetyCar =
        Math.random() < 0.4 ? "Yes" : "No";

    const redFlag =
        Math.random() < 0.15 ? "Yes" : "No";

    document.getElementById("result").innerHTML = `
        <h3>Race Result</h3>
        <p>Finished P${finish}</p>
        <p>Safety Car: ${safetyCar}</p>
        <p>Red Flag: ${redFlag}</p>
    `;

    const selectedDriver = driver.value;

    championship[selectedDriver] =
        (championship[selectedDriver] || 0)
        + (21 - finish);

    renderStandings();
});

function renderStandings() {

    const standings =
        document.getElementById("standings");

    standings.innerHTML = "";

    const sortedDrivers =
        Object.entries(championship)
        .sort((a, b) => b[1] - a[1]);

    sortedDrivers.forEach((entry, index) => {

        standings.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${entry[0]}</td>
                <td>${entry[1]}</td>
            </tr>
        `;
    });
}

let currentSeason = 2010;

document.getElementById("nextSeason")
.addEventListener("click", () => {

    if (currentSeason < 2026) {
        currentSeason++;
    }

    document.getElementById("careerYear")
        .textContent = currentSeason;

    year.value = currentSeason;

    updateTeams();
});

year.value = "2010";

updateTeams();
