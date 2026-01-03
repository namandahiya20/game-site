const games = [
    // Add 50+ game objects here. Each has a title and embed URL.
    // Example: Use free HTML5 games from itch.io or GameCore.
    { title: "Game 1: Simple Runner", url: "https://example.com/game1.html" }, // Replace with real embed URLs
    { title: "Game 2: Puzzle Quest", url: "https://example.com/game2.html" },
    // ... Repeat for 50+ games. For quick setup, generate placeholders:
];

for (let i = 1; i <= 50; i++) {
    games.push({
        title: Game ${i}: Fun Online Game ${i},
        url: https://example.com/game${i}.html // Replace with actual game embeds, e.g., <iframe src="https://itch.io/embed/123456"></iframe>
    });
}

const gameList = document.getElementById('game-list');
games.forEach(game => {
    const gameDiv = document.createElement('div');
    gameDiv.className = 'game-item';
    gameDiv.innerHTML = `
        <h3>${game.title}</h3>
        <iframe src="${game.url}" allowfullscreen></iframe>
        <p>Play and support via ads!</p>
    `;
    gameList.appendChild(gameDiv);
});