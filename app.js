// URL base de la API - 151 POKÉMON
const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

// Contenedores en el DOM
const pokemonListContainer = document.getElementById("pokemon-list");
const pokemonDetailContainer = document.getElementById("pokemon-detail");
// NUEVO: Contenedor de la portada
const portadaContainer = document.getElementById('portada-container');

// Variables globales
let allPokemons = [];
let filteredPokemons = [];
let currentView = null;
let currentTypeFilter = '';
let backgroundMusic = null;
let isMusicMuted = false;
let isSfxMuted = false;

// Lista de Pokémon legendarios (IDs)
const legendaryPokemons = [144, 145, 146, 150, 151];

// Función para reproducir sonidos
function playSound(soundFile) {
    if (isSfxMuted) return;
    try {
        const audio = new Audio(`sonidos/${soundFile}`);
        audio.volume = 0.4;
        audio.play().catch(e => console.error('Error al reproducir sonido:', e));
    } catch (error) {
        console.error('Error con el audio:', error);
    }
}

// Música de fondo Pokémon
function playBackgroundMusic() {
    if (backgroundMusic) return;
    backgroundMusic = new Audio('sonidos/Pikachu.mp3');
    backgroundMusic.volume = 0.2;
    backgroundMusic.loop = true;

    document.addEventListener('click', function startMusic() {
        if (!isMusicMuted) {
            backgroundMusic.play().catch(e => console.log('Música de fondo no pudo iniciarse.'));
        }
    }, { once: true });
}

// Funciones para control de audio
function toggleBackgroundMusic() {
    isMusicMuted = !isMusicMuted;
    const musicBtn = document.getElementById('music-toggle');
    if (isMusicMuted) {
        backgroundMusic.pause();
        musicBtn.classList.add('muted');
        musicBtn.innerHTML = '🔇';
    } else {
        backgroundMusic.play().catch(e => console.log('No se pudo reanudar la música.'));
        musicBtn.classList.remove('muted');
        musicBtn.innerHTML = '🎵';
    }
    localStorage.setItem('musicMuted', isMusicMuted);
}

function toggleSfx() {
    isSfxMuted = !isSfxMuted;
    const sfxBtn = document.getElementById('sfx-toggle');
    if (isSfxMuted) {
        sfxBtn.classList.add('muted');
        sfxBtn.innerHTML = '🔇';
    } else {
        sfxBtn.classList.remove('muted');
        sfxBtn.innerHTML = '🔊';
        const tempAudio = new Audio('sonidos/Agregar.mp3');
        tempAudio.volume = 0.4;
        tempAudio.play();
    }
    localStorage.setItem('sfxMuted', isSfxMuted);
}

// Función para obtener la lista de Pokémon
async function fetchAllPokemons() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const pokemonList = data.results;

        const pokemonDetails = await Promise.all(
            pokemonList.map(async (pokemon, index) => {
                const res = await fetch(pokemon.url);
                const pokemonData = await res.json();
                pokemonData.displayId = (index + 1).toString().padStart(3, '0');
                pokemonData.isLegendary = legendaryPokemons.includes(index + 1);
                return pokemonData;
            })
        );
        allPokemons = pokemonDetails;
    } catch (error) {
        console.error("Error al obtener los Pokémon:", error);
    }
}

// ======================================================
// ==== FUNCIONES PARA CONTROLAR VISTAS/PORTADAS ====
// ======================================================

function resetFiltersAndSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('type-filter').value = '';
    currentTypeFilter = '';
}

function updateActiveViewUI(activeView) {
    document.querySelectorAll('.pokedex__nav-btn').forEach(btn => {
        btn.classList.remove('pokedex__nav-btn--active');
    });
    if (activeView) {
        document.getElementById(`nav-${activeView}`).classList.add('pokedex__nav-btn--active');
    }
}

function showInitialView() {
    playSound('Agregar.mp3');
    currentView = 'initial';
    resetFiltersAndSearch();
    updateActiveViewUI('initial');
    applyAllFilters();
}

function showAllView() {
    playSound('Agregar.mp3');
    currentView = 'all';
    resetFiltersAndSearch();
    updateActiveViewUI('all');
    applyAllFilters();
}

function showLegendaryView() {
    playSound('Agregar.mp3');
    currentView = 'legendary';
    resetFiltersAndSearch();
    updateActiveViewUI('legendary');
    applyAllFilters();
}

// ======================================================

// MODIFICADO: Función para renderizar todos los Pokémon o la portada
function renderAllPokemons() {
    // Primero, limpiamos solo las tarjetas de Pokémon, no la portada
    pokemonListContainer.querySelectorAll('.pokemon-card').forEach(card => card.remove());

    if (filteredPokemons.length > 0) {
        portadaContainer.style.display = 'none'; // Oculta la portada
        filteredPokemons.forEach(pokemon => {
            renderPokemonCard(pokemon);
        });
    } else {
        // Si no hay Pokémon para mostrar, decide si mostrar la portada o nada
        const searchTerm = document.getElementById('search-input').value;
        // Muestra la portada solo si estamos en el estado inicial (sin vista, sin búsqueda)
        if (!searchTerm && currentView === null) {
            portadaContainer.style.display = 'flex'; // Muestra la portada
        } else {
            portadaContainer.style.display = 'none'; // Oculta si se buscó y no hay resultados
        }
    }
    updatePokemonCount();
    setupPokemonHover();
}

function renderPokemonCard(pokemon) {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const mainType = pokemon.types[0].type.name;
    card.classList.add(`pokemon-card--${mainType}`);

    if (pokemon.isLegendary) {
        card.classList.add('pokemon-card--legendary');
    }

    const favorites = getFavorites();
    const isFavorite = favorites.some(fav => fav.id === pokemon.id);

    card.innerHTML = `
        <span class="pokemon-card__id">#${pokemon.displayId}</span>
        ${pokemon.isLegendary ? '<span class="pokemon-card__legendary-badge">⭐</span>' : ''}
        <button class="card-favorite-btn ${isFavorite ? 'card-favorite-btn--active' : ''}"
                onclick="event.stopPropagation(); toggleFavorite(${pokemon.id}, '${pokemon.name}', '${pokemon.sprites.front_default}', '${pokemon.displayId}')">
            ${isFavorite ? '❤️' : '🤍'}
        </button>
        <img class="pokemon-card__image" src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <h3 class="pokemon-card__name">${pokemon.name}</h3>
        <div class="pokemon-card__types">
            ${pokemon.types.map(t => `<span class="type-badge type-badge--${t.type.name}">${t.type.name}</span>`).join('')}
        </div>
        
        <div class="pokemon-card__tooltip">
            <h4>${pokemon.name} #${pokemon.displayId}</h4>
            <div class="tooltip-types">
                ${pokemon.types.map(t => `<span class="type-badge type-badge--${t.type.name}">${t.type.name}</span>`).join('')}
            </div>
            <div class="tooltip-stats">
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
                <p><strong>XP:</strong> ${pokemon.base_experience || 'N/A'}</p>
            </div>
        </div>
    `;

    card.addEventListener("click", () => {
        playSound('Atrapar.mp3');
        showPokemonDetail(pokemon);
    });

    pokemonListContainer.appendChild(card);
}

function setupPokemonHover() {
    const cards = document.querySelectorAll('.pokemon-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const tooltip = this.querySelector('.pokemon-card__tooltip');
            if (tooltip) {
                tooltip.style.display = 'block';
                const rect = this.getBoundingClientRect();
                const tooltipRect = tooltip.getBoundingClientRect();
                
                if (rect.right + tooltipRect.width > window.innerWidth) {
                    tooltip.style.left = 'auto';
                    tooltip.style.right = '100%';
                } else {
                    tooltip.style.left = '50%';
                    tooltip.style.right = 'auto';
                }
            }
        });

        card.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.pokemon-card__tooltip');
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });
    });
}

function showPokemonDetail(pokemon) {
    const detailContent = pokemonDetailContainer.querySelector('.pokedex__detail-content');
    const favorites = getFavorites();
    const isFavorite = favorites.some(fav => fav.id === pokemon.id);
    const statNames = { 'hp': 'HP', 'attack': 'Ataque', 'defense': 'Defensa', 'special-attack': 'Ataque Especial', 'special-defense': 'Defensa Especial', 'speed': 'Velocidad' };

    detailContent.innerHTML = `
        <div class="pokedex__detail-header">
            <h2 class="pokedex__detail-title">${pokemon.name} <span class="pokedex__detail-id">#${pokemon.displayId}</span></h2>
            ${pokemon.isLegendary ? '<span class="pokemon-card__legendary-badge">⭐ Pokémon Legendario</span>' : ''}
            <div class="pokedex__detail-types">${pokemon.types.map(t => `<span class="type-badge type-badge--${t.type.name}">${t.type.name}</span>`).join('')}</div>
        </div>
        <img class="pokedex__detail-image" src="${pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}" alt="${pokemon.name}">
        <div class="pokedex__detail-info">
            <div class="info-basic">
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
                <p><strong>Experiencia base:</strong> ${pokemon.base_experience || 'N/A'}</p>
            </div>
            <div class="pokedex__detail-stats">
                <h3>Estadísticas Base</h3>
                ${pokemon.stats.map(stat => {
                    const statName = statNames[stat.stat.name] || stat.stat.name;
                    const percentage = (stat.base_stat / 255) * 100;
                    return `
                    <div class="stat-bar">
                        <span class="stat-name">${statName}:</span>
                        <div class="stat-bar__container">
                            <div class="stat-bar__fill" style="width: ${percentage}%"></div>
                        </div>
                        <span class="stat-value">${stat.base_stat}</span>
                    </div>`;
                }).join('')}
            </div>
        </div>
        <button class="favorite-btn ${isFavorite ? 'favorite-btn--active' : ''}"
                onclick="toggleFavorite(${pokemon.id}, '${pokemon.name}', '${pokemon.sprites.front_default}', '${pokemon.displayId}')">
            ${isFavorite ? '★ Quitar de favoritos' : '⭐ Añadir a favoritos'}
        </button>
    `;
}

function getFavorites() { return JSON.parse(localStorage.getItem('pokemonFavorites')) || []; }
function saveFavorites(favorites) { localStorage.setItem('pokemonFavorites', JSON.stringify(favorites)); }
function toggleFavorite(id, name, image, displayId) {
    let favorites = getFavorites();
    const existingIndex = favorites.findIndex(fav => fav.id === id);
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
        showNotification(`❌ ${name} quitado de favoritos`);
        playSound('Agregar.mp3');
    } else {
        favorites.push({ id, name, image, displayId });
        showNotification(`⭐ ${name} añadido a favoritos`);
        playSound('Atrapar.mp3');
    }
    saveFavorites(favorites);
    applyAllFilters(); // Se llama a applyAllFilters para que se re-renderice la lista actual
    displayFavorites();
    const currentPokemon = allPokemons.find(p => p.id === id);
    if (currentPokemon && pokemonDetailContainer.querySelector('.pokedex__detail-title')) {
        showPokemonDetail(currentPokemon);
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'app__notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => { notification.remove(); }, 3000);
}

function displayFavorites() {
    const favoritesContainer = document.getElementById('favorites-list');
    const favorites = getFavorites();
    favoritesContainer.innerHTML = '';
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = '<p class="pokedex__favorites-empty">No tienes Pokémon favoritos aún.</p>';
        return;
    }
    favorites.forEach(fav => {
        const favElement = document.createElement('div');
        favElement.classList.add('pokemon-card', 'pokemon-card--favorite');
        favElement.innerHTML = `
            <span class="pokemon-card__id">#${fav.displayId}</span>
            <img src="${fav.image}" alt="${fav.name}">
            <h3>${fav.name}</h3>`;
        favoritesContainer.appendChild(favElement);
    });
}

function togglePokedexMode() {
    playSound('Agregar.mp3');
    const body = document.body;
    const toggleBtn = document.querySelector('.controls__mode-toggle');
    if (body.classList.contains('pokedex-mode')) {
        body.classList.remove('pokedex-mode');
        toggleBtn.textContent = '🎮 Modo Pokédex';
        showNotification('🔲 Modo Normal Activado');
    } else {
        body.classList.add('pokedex-mode');
        toggleBtn.textContent = '📱 Modo Normal';
        showNotification('🎮 Modo Pokédex Activado');
    }
    localStorage.setItem('pokedexMode', body.classList.contains('pokedex-mode'));
}

document.getElementById('search-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchPokemon();
    }
});

function filterByType(type) {
    playSound('Agregar.mp3');
    currentTypeFilter = type;
    applyAllFilters();
}

function searchPokemon() {
    playSound('Agregar.mp3');
    currentView = null;
    updateActiveViewUI(null);
    applyAllFilters();
}

function applyAllFilters() {
    let tempPokemons = [...allPokemons];

    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    if (searchTerm) {
        tempPokemons = tempPokemons.filter(pokemon =>
            pokemon.name.toLowerCase().includes(searchTerm) ||
            pokemon.displayId.includes(searchTerm)
        );
    }

    if (currentTypeFilter) {
        tempPokemons = tempPokemons.filter(pokemon =>
            pokemon.types.some(t => t.type.name === currentTypeFilter)
        );
    }

    if (!searchTerm) {
        if (currentView === 'initial') {
            tempPokemons = tempPokemons.slice(0, 20);
        } else if (currentView === 'legendary') {
            tempPokemons = tempPokemons.filter(pokemon => pokemon.isLegendary);
        } else if (currentView === null) {
            tempPokemons = [];
        }
    }
    
    filteredPokemons = tempPokemons;
    renderAllPokemons();
}

// MODIFICADO: Lógica del contador de Pokémon
function updatePokemonCount() {
    const countElement = document.getElementById('pokemon-count');
    // Si la portada está visible, no mostramos ningún contador
    if (portadaContainer.style.display === 'flex') {
        countElement.textContent = '';
        return;
    }

    if (currentView) {
        let viewTotal = allPokemons.length;
        if (currentView === 'initial') viewTotal = 20;
        if (currentView === 'legendary') viewTotal = legendaryPokemons.length;
        countElement.textContent = `(${filteredPokemons.length} de ${viewTotal})`;
    } else {
        const searchTerm = document.getElementById('search-input').value;
        if (searchTerm || currentTypeFilter) { // Muestra contador si se busca o se filtra por tipo
             countElement.textContent = `(${filteredPokemons.length} encontrados)`;
        } else {
            countElement.textContent = '';
        }
    }
}

// MODIFICADO: El inicio de la aplicación ahora es asíncrono
async function initializeApp() {
    if (localStorage.getItem('pokedexMode') === 'true') {
        document.body.classList.add('pokedex-mode');
        document.querySelector('.controls__mode-toggle').textContent = '📱 Modo Normal';
    }

    isMusicMuted = localStorage.getItem('musicMuted') === 'true';
    const musicBtn = document.getElementById('music-toggle');
    if (isMusicMuted) {
        musicBtn.classList.add('muted');
        musicBtn.innerHTML = '🔇';
    }

    isSfxMuted = localStorage.getItem('sfxMuted') === 'true';
    const sfxBtn = document.getElementById('sfx-toggle');
    if (isSfxMuted) {
        sfxBtn.classList.add('muted');
        sfxBtn.innerHTML = '🔇';
    }

    await fetchAllPokemons();
    displayFavorites();
    playBackgroundMusic();
    
    // MODIFICADO: Asegura que la portada se muestre al inicio y la lista esté vacía
    portadaContainer.style.display = 'flex';
    filteredPokemons = []; // Aseguramos que la lista esté vacía al inicio
    renderAllPokemons(); 
}

// Llamar a la función de inicialización al cargar la página
document.addEventListener('DOMContentLoaded', initializeApp);