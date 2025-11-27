// Function to update the main content based on the page requested
function navigateTo(page) {
    const contentArea = document.getElementById('content');
    
    switch (page) {
        case 'home':
            contentArea.innerHTML = `
                <h2>Welcome Home!</h2>
                <p>This is the main page of the PJSK Fan Web. Use the buttons above to explore different sections!</p>
                <img src="i.imgur.com" alt="Proseka main visual (placeholder)" style="max-width: 100%; height: auto; margin-top: 1rem;">
            `;
            break;
        case 'characters':
            contentArea.innerHTML = `
                <h2>Characters</h2>
                <p>Meet the wonderful cast of Project Sekai. Choose a unit:</p>
                <ul>
                    <li>Leo/need</li>
                    <li>MORE MORE JUMP!</li>
                    <li>Vivid BAD SQUAD</li>
                    <li>Wonderlands x Showtime</li>
                    <li>Nightcord at 25:00</li>
                    <li>Virtual Singers</li>
                </ul>
            `;
            break;
        case 'songs':
            contentArea.innerHTML = `
                <h2>Songs</h2>
                <p>Browse a list of original and cover songs available in the game.</p>
                <p>Popular songs include: *Miku*, *Roki*, *Tell Your World*.</p>
            `;
            break;
        case 'events':
            contentArea.innerHTML = `
                <h2>Events</h2>
                <p>Check out past, current, and upcoming in-game events and their stories.</p>
                <p>Current Event: *Placeholder Event Name*</p>
            `;
            break;
        case 'about':
            contentArea.innerHTML = `
                <h2>About This Site</h2>
                <p>This fan website was created using HTML, CSS, and JavaScript. It is a fan project and is not affiliated with the official game developers.</p>
            `;
            break;
        default:
            contentArea.innerHTML = `
                <h2>Page Not Found</h2>
                <p>Sorry, the page you requested does not exist.</p>
            `;
    }
}

// Set the initial page load to 'home'
document.addEventListener('DOMContentLoaded', (event) => {
    navigateTo('home');
});
