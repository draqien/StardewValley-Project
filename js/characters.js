export async function initCharacters() {
    const grid = document.getElementById('characters-grid');
    const info = document.getElementById('character-info');

    let characters = [];

    async function getCharacters() {
        try {
            const response = await fetch('./data/characters.json');

            if (!response.ok) {
                throw new Error('Failed to load characters');
            }

            characters = await response.json();

            renderCharacters();

            if (characters.length > 0) {
                selectCharacter(characters[0].id);
            }
        } catch (error) {
            console.error(error);

            grid.textContent = 'Не удалось загрузить персонажей.';
        }
    }

    function renderCharacters() {
        grid.replaceChildren();

        characters.forEach(character => {
            const card = document.createElement('button');

            card.type = 'button';
            card.className = 'character-card';

            card.dataset.id = character.id;
            card.setAttribute('aria-pressed', 'false');

            const image = document.createElement('img');

            image.src = character.image;
            image.alt = character.name;

            card.append(image);

            card.addEventListener('click', () => {
                selectCharacter(character.id);
            });

            grid.append(card);
        });
    }

    function selectCharacter(id) {

        const selected = characters.find(character =>
            character.id === id
        );

        if (!selected) return;

        const cards = grid.querySelectorAll('.character-card');

        cards.forEach(card => {
            const isSelected = Number(card.dataset.id) === id;

            card.classList.toggle('selected', isSelected);
            card.classList.toggle('dimmed', !isSelected);

            card.setAttribute('aria-pressed', String(isSelected));
        });

        renderInfo(selected);
    }

    function renderInfo(character) {

        info.replaceChildren();

        const imageContainer = document.createElement('div');
        imageContainer.className = 'character-info-image';

        const image = document.createElement('img');

        image.src = character.image;
        image.alt = character.name;

        imageContainer.append(image);

        const details = document.createElement('div');
        details.className = 'character-details';

        const name = document.createElement('h3');
        name.textContent = character.name;

        const role = document.createElement('p');
        role.className = 'character-role';
        role.textContent = character.role;

        const description = document.createElement('p');
        description.className = 'character-description';
        description.textContent = character.description;

        const facts = document.createElement('div');
        facts.className = 'character-facts';

        const birthday = document.createElement('span');
        birthday.className = 'character-fact';
        birthday.textContent = `Birthday: ${character.birthday}`;

        const home = document.createElement('span');
        home.className = 'character-fact';
        home.textContent = `Home: ${character.home}`;

        const gifts = document.createElement('span');
        gifts.className = 'character-fact';
        gifts.textContent = `Loved gifts: ${character.gifts.join(', ')}`;

        facts.append(birthday, home, gifts);

        details.append(name, role, description, facts);

        info.append(imageContainer, details);

        info.style.animation = 'none';

        void info.offsetWidth;

        info.style.animation = '';
    }

    await getCharacters();
}