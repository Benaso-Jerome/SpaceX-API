/* ============================================
   SpaceX API Configuration
   ============================================ */

/**
 * Base URL for SpaceX API v4
 * Documentation: https://github.com/r-spacex/SpaceX-API
 */
const SPACEX_API_BASE_URL = 'https://api.spacexdata.com/v4/';

/**
 * API Endpoints used in this application:
 * - /launches/upcoming - Get upcoming launches
 * - /launches/past - Get past launches
 * - /rockets - Get all rockets
 * - /ships - Get all ships
 */

/* ============================================
   DOM Element References
   ============================================ */
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterButtons = document.querySelectorAll('.btn-filter');
const resultsContainer = document.getElementById('resultsContainer');
const errorContainer = document.getElementById('errorContainer');
const loadingIndicator = document.getElementById('loadingIndicator');
const darkModeToggle = document.getElementById('darkModeToggle');

/* ============================================
   State Management
   ============================================ */
let currentFilter = null;
let isLoading = false;

/* ============================================
   Utility/Helper Functions
   ============================================ */

/**
 * Trims whitespace from input string
 * @param {string} str - Input string
 * @returns {string} - Trimmed string
 */
function trimInput(str) {
    return str.trim();
}

/**
 * Validates if input is empty or contains only whitespace
 * @param {string} input - Input to validate
 * @returns {boolean} - True if input is valid (not empty)
 */
function isValidInput(input) {
    const trimmed = trimInput(input);
    return trimmed.length > 0;
}

/**
 * Formats date string to readable format
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date string
 */
function formatDate(dateString) {
    if (!dateString) return 'Date not available';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (error) {
        return 'Invalid date';
    }
}

/**
 * Truncates text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
function truncateText(text, maxLength = 150) {
    if (!text) return 'No details available';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

/**
 * Shows loading indicator
 */
function showLoading() {
    loadingIndicator.classList.remove('hidden');
    isLoading = true;
    disableButtons();
}

/**
 * Hides loading indicator
 */
function hideLoading() {
    loadingIndicator.classList.add('hidden');
    isLoading = false;
    enableButtons();
}

/**
 * Disables all buttons during loading
 */
function disableButtons() {
    searchBtn.disabled = true;
    filterButtons.forEach(btn => btn.disabled = true);
}

/**
 * Re-enables all buttons after loading
 */
function enableButtons() {
    searchBtn.disabled = false;
    filterButtons.forEach(btn => btn.disabled = false);
}

/**
 * Shows error message in error container
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorContainer.textContent = message;
    errorContainer.classList.remove('hidden');
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        errorContainer.classList.add('hidden');
    }, 5000);
}

/**
 * Hides error message
 */
function hideError() {
    errorContainer.classList.add('hidden');
}

/**
 * Clears results container
 */
function clearResults() {
    resultsContainer.innerHTML = '';
}

/* ============================================
   API Functions (using fetch with async/await)
   ============================================ */

/**
 * Makes a generic API request to SpaceX API
 * @param {string} endpoint - API endpoint (e.g., 'launches/upcoming')
 * @returns {Promise<Array|Object>} - API response data
 */
async function fetchSpaceXData(endpoint) {
    try {
        const response = await fetch(`${SPACEX_API_BASE_URL}${endpoint}`);

        // Handle HTTP errors
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw new Error(`Failed to fetch data: ${error.message}`);
    }
}

/**
 * Fetches upcoming launches from SpaceX API
 * @returns {Promise<Array>} - Array of upcoming launch objects
 */
async function fetchUpcomingLaunches() {
    return await fetchSpaceXData('launches/upcoming');
}

/**
 * Fetches past launches from SpaceX API
 * @returns {Promise<Array>} - Array of past launch objects
 */
async function fetchPastLaunches() {
    return await fetchSpaceXData('launches/past');
}

/**
 * Fetches all rockets from SpaceX API
 * @returns {Promise<Array>} - Array of rocket objects
 */
async function fetchRockets() {
    return await fetchSpaceXData('rockets');
}

/**
 * Fetches all ships from SpaceX API
 * @returns {Promise<Array>} - Array of ship objects
 */
async function fetchShips() {
    return await fetchSpaceXData('ships');
}

/**
 * Fetches a specific rocket by ID
 * @param {string} rocketId - Rocket ID
 * @returns {Promise<Object>} - Rocket object
 */
async function fetchRocketById(rocketId) {
    return await fetchSpaceXData(`rockets/${rocketId}`);
}

/**
 * Searches across launches, rockets, and ships
 * @param {string} query - Search query
 * @returns {Promise<Object>} - Object containing search results
 */
async function searchSpaceXData(query) {
    try {
        // Fetch all data types in parallel
        const [launches, rockets, ships] = await Promise.all([
            fetchPastLaunches().catch(() => []),
            fetchRockets().catch(() => []),
            fetchShips().catch(() => [])
        ]);

        const searchTerm = query.toLowerCase();

        // Filter launches
        const matchingLaunches = launches.filter(launch => {
            const name = (launch.name || '').toLowerCase();
            const details = (launch.details || '').toLowerCase();
            return name.includes(searchTerm) || details.includes(searchTerm);
        });

        // Filter rockets
        const matchingRockets = rockets.filter(rocket => {
            const name = (rocket.name || '').toLowerCase();
            const description = (rocket.description || '').toLowerCase();
            return name.includes(searchTerm) || description.includes(searchTerm);
        });

        // Filter ships
        const matchingShips = ships.filter(ship => {
            const name = (ship.name || '').toLowerCase();
            const type = (ship.type || '').toLowerCase();
            return name.includes(searchTerm) || type.includes(searchTerm);
        });

        return {
            launches: matchingLaunches,
            rockets: matchingRockets,
            ships: matchingShips
        };
    } catch (error) {
        throw new Error(`Search failed: ${error.message}`);
    }
}

/* ============================================
   DOM Manipulation Functions
   ============================================ */

/**
 * Renders launch cards in the results container
 * @param {Array} launches - Array of launch objects
 */
function renderLaunches(launches) {
    if (!launches || launches.length === 0) {
        renderEmptyState('No launches found');
        return;
    }

    clearResults();
    const cardGrid = document.createElement('div');
    cardGrid.className = 'card-grid';

    launches.forEach(launch => {
        const card = createLaunchCard(launch);
        cardGrid.appendChild(card);
    });

    resultsContainer.appendChild(cardGrid);
}

/**
 * Creates a launch card element
 * @param {Object} launch - Launch object from API
 * @returns {HTMLElement} - Launch card element
 */
function createLaunchCard(launch) {
    const card = document.createElement('div');
    card.className = 'card';

    const title = launch.name || 'Unnamed Launch';
    const date = formatDate(launch.date_utc);
    const details = truncateText(launch.details);
    const imageUrl = launch.links?.flickr?.original?.[0] || launch.links?.patch?.large || null;
    const isUpcoming = launch.upcoming || false;

    card.innerHTML = `
        ${imageUrl ? `<img src="${imageUrl}" alt="${title}" class="card-image" onerror="this.style.display='none'">` : ''}
        <div class="card-header">
            <div>
                <h3 class="card-title">${title}</h3>
                <p class="card-date">${date}</p>
            </div>
        </div>
        <p class="card-details">${details}</p>
        <span class="card-badge ${isUpcoming ? 'badge-upcoming' : 'badge-past'}">
            ${isUpcoming ? 'Upcoming' : 'Past Launch'}
        </span>
    `;

    return card;
}

/**
 * Renders rocket cards in the results container
 * @param {Array} rockets - Array of rocket objects
 */
function renderRockets(rockets) {
    if (!rockets || rockets.length === 0) {
        renderEmptyState('No rockets found');
        return;
    }

    clearResults();
    const cardGrid = document.createElement('div');
    cardGrid.className = 'card-grid';

    rockets.forEach(rocket => {
        const card = createRocketCard(rocket);
        cardGrid.appendChild(card);
    });

    resultsContainer.appendChild(cardGrid);
}

/**
 * Creates a rocket card element
 * @param {Object} rocket - Rocket object from API
 * @returns {HTMLElement} - Rocket card element
 */
function createRocketCard(rocket) {
    const card = document.createElement('div');
    card.className = 'card';

    const name = rocket.name || 'Unnamed Rocket';
    const description = truncateText(rocket.description);
    const imageUrl = rocket.flickr_images?.[0] || null;
    const active = rocket.active ? 'Active' : 'Retired';
    const costPerLaunch = rocket.cost_per_launch ? `$${(rocket.cost_per_launch / 1000000).toFixed(1)}M` : 'N/A';

    card.innerHTML = `
        ${imageUrl ? `<img src="${imageUrl}" alt="${name}" class="card-image" onerror="this.style.display='none'">` : ''}
        <div class="card-header">
            <div>
                <h3 class="card-title">${name}</h3>
            </div>
        </div>
        <p class="card-details">${description}</p>
        <div style="margin-top: 1rem;">
            <span class="card-badge ${rocket.active ? 'badge-success' : 'badge-past'}">${active}</span>
            <span class="card-badge badge-past" style="margin-left: 0.5rem;">Cost: ${costPerLaunch}</span>
        </div>
    `;

    return card;
}

/**
 * Renders ship cards in the results container
 * @param {Array} ships - Array of ship objects
 */
function renderShips(ships) {
    if (!ships || ships.length === 0) {
        renderEmptyState('No ships found');
        return;
    }

    clearResults();
    const cardGrid = document.createElement('div');
    cardGrid.className = 'card-grid';

    ships.forEach(ship => {
        const card = createShipCard(ship);
        cardGrid.appendChild(card);
    });

    resultsContainer.appendChild(cardGrid);
}

/**
 * Creates a ship card element
 * @param {Object} ship - Ship object from API
 * @returns {HTMLElement} - Ship card element
 */
function createShipCard(ship) {
    const card = document.createElement('div');
    card.className = 'card';

    const name = ship.name || 'Unnamed Ship';
    const type = ship.type || 'Unknown Type';
    const yearBuilt = ship.year_built || 'Unknown';
    const imageUrl = ship.image || null;
    const active = ship.active ? 'Active' : 'Inactive';

    card.innerHTML = `
        ${imageUrl ? `<img src="${imageUrl}" alt="${name}" class="card-image" onerror="this.style.display='none'">` : ''}
        <div class="card-header">
            <div>
                <h3 class="card-title">${name}</h3>
            </div>
        </div>
        <p class="card-details">
            <strong>Type:</strong> ${type}<br>
            <strong>Year Built:</strong> ${yearBuilt}
        </p>
        <span class="card-badge ${ship.active ? 'badge-success' : 'badge-past'}">${active}</span>
    `;

    return card;
}

/**
 * Renders image gallery for past launches
 * @param {Array} launches - Array of launch objects with images
 */
function renderImageGallery(launches) {
    const images = [];

    launches.forEach(launch => {
        const launchImages = launch.links?.flickr?.original || [];
        launchImages.forEach(imageUrl => {
            images.push({
                url: imageUrl,
                title: launch.name || 'Launch Image'
            });
        });
    });

    if (images.length === 0) {
        renderEmptyState('No images found');
        return;
    }

    clearResults();
    const gallery = document.createElement('div');
    gallery.className = 'image-gallery';

    images.slice(0, 20).forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = image.url;
        img.alt = image.title;
        img.className = 'gallery-image';
        img.onerror = function () {
            this.parentElement.style.display = 'none';
        };

        const caption = document.createElement('div');
        caption.className = 'gallery-caption';
        caption.textContent = image.title;

        galleryItem.appendChild(img);
        galleryItem.appendChild(caption);
        gallery.appendChild(galleryItem);
    });

    resultsContainer.appendChild(gallery);
}

/**
 * Renders search results
 * @param {Object} results - Search results object
 */
function renderSearchResults(results) {
    clearResults();

    const hasResults = results.launches.length > 0 ||
        results.rockets.length > 0 ||
        results.ships.length > 0;

    if (!hasResults) {
        renderEmptyState('No results found for your search');
        return;
    }

    const container = document.createElement('div');

    if (results.launches.length > 0) {
        const section = document.createElement('section');
        section.innerHTML = '<h2 style="margin: 2rem 0 1rem; color: var(--accent-color);">Matching Launches</h2>';
        const cardGrid = document.createElement('div');
        cardGrid.className = 'card-grid';
        results.launches.forEach(launch => {
            cardGrid.appendChild(createLaunchCard(launch));
        });
        section.appendChild(cardGrid);
        container.appendChild(section);
    }

    if (results.rockets.length > 0) {
        const section = document.createElement('section');
        section.innerHTML = '<h2 style="margin: 2rem 0 1rem; color: var(--accent-color);">Matching Rockets</h2>';
        const cardGrid = document.createElement('div');
        cardGrid.className = 'card-grid';
        results.rockets.forEach(rocket => {
            cardGrid.appendChild(createRocketCard(rocket));
        });
        section.appendChild(cardGrid);
        container.appendChild(section);
    }

    if (results.ships.length > 0) {
        const section = document.createElement('section');
        section.innerHTML = '<h2 style="margin: 2rem 0 1rem; color: var(--accent-color);">Matching Ships</h2>';
        const cardGrid = document.createElement('div');
        cardGrid.className = 'card-grid';
        results.ships.forEach(ship => {
            cardGrid.appendChild(createShipCard(ship));
        });
        section.appendChild(cardGrid);
        container.appendChild(section);
    }

    resultsContainer.appendChild(container);
}

/**
 * Renders empty state message
 * @param {string} message - Message to display
 */
function renderEmptyState(message) {
    clearResults();
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = `
        <div class="empty-state-icon">🔍</div>
        <h3>${message}</h3>
        <p>Try a different search term or select a category above.</p>
    `;
    resultsContainer.appendChild(emptyState);
}

/**
 * Updates active filter button styling
 * @param {string} filterType - Type of filter (upcoming, past, rockets, ships)
 */
function updateActiveFilter(filterType) {
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filterType) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/* ============================================
   Event Handlers
   ============================================ */

/**
 * Handles filter button clicks
 * @param {string} filterType - Type of filter to apply
 */
async function handleFilter(filterType) {
    if (isLoading) return;

    currentFilter = filterType;
    updateActiveFilter(filterType);
    hideError();
    showLoading();

    try {
        let data;

        switch (filterType) {
            case 'upcoming':
                data = await fetchUpcomingLaunches();
                renderLaunches(data);
                break;
            case 'past':
                data = await fetchPastLaunches();
                renderLaunches(data);
                // Also show image gallery for past launches
                renderImageGallery(data);
                break;
            case 'rockets':
                data = await fetchRockets();
                renderRockets(data);
                break;
            case 'ships':
                data = await fetchShips();
                renderShips(data);
                break;
            default:
                throw new Error('Invalid filter type');
        }
    } catch (error) {
        showError(`Failed to load ${filterType}: ${error.message}`);
        renderEmptyState(`Error loading ${filterType}`);
    } finally {
        hideLoading();
    }
}

/**
 * Handles search button click
 */
async function handleSearch() {
    if (isLoading) return;

    const query = searchInput.value;

    // Input validation
    if (!isValidInput(query)) {
        showError('Please enter a search term');
        return;
    }

    const trimmedQuery = trimInput(query);
    hideError();
    showLoading();

    try {
        const results = await searchSpaceXData(trimmedQuery);
        renderSearchResults(results);
    } catch (error) {
        showError(`Search failed: ${error.message}`);
        renderEmptyState('Search error occurred');
    } finally {
        hideLoading();
    }
}

/**
 * Handles Enter key press in search input
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleSearchKeyPress(event) {
    if (event.key === 'Enter') {
        handleSearch();
    }
}

/**
 * Toggles dark mode
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDarkMode);
}

/* ============================================
   Event Listeners
   ============================================ */

// Search button click
searchBtn.addEventListener('click', handleSearch);

// Enter key in search input
searchInput.addEventListener('keypress', handleSearchKeyPress);

// Filter button clicks
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const filterType = btn.dataset.filter;
        handleFilter(filterType);
    });
});

// Dark mode toggle
darkModeToggle.addEventListener('click', toggleDarkMode);

// Load dark mode preference
window.addEventListener('DOMContentLoaded', () => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }
});

