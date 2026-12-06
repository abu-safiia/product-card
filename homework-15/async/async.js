let users = [];

const statusEl = document.querySelector('#status');
const messageEl = document.querySelector('#message');
const cardsEl = document.querySelector('#cards');
const deleteAllBtn = document.querySelector('#delete-all');
const getAllBtn = document.querySelector('#get-all');

function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

async function fetchUsers() {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const response = await fetch('./users.json');

    if (!response.ok) {
        throw new Error('Не удалось загрузить данные');
    }

    const data = await response.json();
    return data.users;
}


function deleteUser(id) {
    users = users.filter((user) => user.id !== id);
    saveUsers();
    renderUsers();
    messageEl.textContent = 'Карточка удалена';
}


function renderUsers() {
    cardsEl.innerHTML = '';

    users.forEach((user) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3 class="card__title">${user.name} ${user.surname}</h3>
            <p class="card__text">Email: ${user.email}</p>
            <p class="card__text">Возраст: ${user.age}</p>
        `;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'card__delete';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', () => {
            deleteUser(user.id);
        });

        card.append(deleteBtn);
        cardsEl.append(card);
    });
}


async function init() {
    const saved = localStorage.getItem('users');


    if (saved !== null) {
        users = JSON.parse(saved);
        renderUsers();
        return;
    }

    statusEl.textContent = 'Данные загружаются';

    try {
        users = await fetchUsers();
        saveUsers();
        statusEl.textContent = '';
        renderUsers();
    } catch (error) {
        console.error(error);
        statusEl.textContent = 'Ошибка при загрузке данных';
        statusEl.classList.add('status--error');
    }
}


deleteAllBtn.addEventListener('click', () => {
    if (users.length === 0) {
        messageEl.textContent = 'Карточек и так нет';
        return;
    }

    users = [];
    saveUsers();
    renderUsers();
    messageEl.textContent = 'Все карточки удалены';
});


getAllBtn.addEventListener('click', async () => {
    messageEl.textContent = '';
    statusEl.classList.remove('status--error');
    statusEl.textContent = 'Данные загружаются';

    try {
        const allUsers = await fetchUsers();
        statusEl.textContent = '';

        if (users.length === allUsers.length) {
            messageEl.textContent = 'Все пользователи уже отображены';
            return;
        }

        users = allUsers;
        saveUsers();
        renderUsers();
        messageEl.textContent = 'Все карточки получены';
    } catch (error) {
        console.error(error);
        statusEl.textContent = 'Ошибка при загрузке данных';
        statusEl.classList.add('status--error');
    }
});

init();
