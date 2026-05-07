'use strict'

// const ol = document.createElement('ol');
// ol.classList.add('listSongs');
// title.textContent = 'Список покупок';

function creatEl(el) {
    let newEl = document.createElement(el);
    return newEl;
}

function addClass(el, htmlClass) {
    const newEl = creatEl(el);
    newEl.classList.add(htmlClass)
    return newEl;
}

function addText(el, textContent) {
    const newEl = creatEl(el);
    newEl.textContent = textContent;
    return newEl;
}

// console.log(addClass('ol', 'list'));
// console.log(addText('p', 'New Text'));




// ---------- 1. Події миші ----------
// ---------- 2. Події клавіатури ----------
// ---------- 3. Події форми ----------
// ---------- 4. Події документа ----------
// ---------- 5. Події CSS ----------

// ------------------ Додавання поточного року в блок -------------
const textRights = document.getElementById('rights');
const addCurrentYear = (el) => el.append(new Date().getFullYear());
// addCurrentYear(textRights);

// ------------------- Створення тегу по даним з інпута ---------

const inptTagName = document.getElementById('tag-name');
const btnCreateEl = document.getElementById('btn_add_el');
const blockNewEl = document.getElementById('block-new-el');
// const arrTags = ['div']

btnCreateEl.addEventListener('click', () => {
    if (inptTagName.value.trim()) {
        let newEl = document.createElement(inptTagName.value);
        newEl.textContent = 'Новий елемент!';
        blockNewEl.append(newEl);
    } else {
        alert(`Введить назву тегу в input!`);
    }
    inptTagName.value = '';
});
// --------------------- Об'єкт Event ---------------------

// event
const btnsAction = document.querySelectorAll('[data-purpose="action"]');
let btnSend;

btnsAction.forEach(btn => (btn.textContent === 'Send') ? (btnSend = btn) : '');
btnSend.classList.add('btn-send');


let checkDataEvent = (event) => console.log(event);

// btnSend.onclick = checkDataEvent;
// btnSend.onclick = () => alert(`Миша на кнопці!`);

btnSend.addEventListener('click', checkDataEvent);
btnSend.addEventListener('click', () => alert(`Миша на кнопці!`));
// --------------------

const btnsCurrency =  document.querySelectorAll('[data-currency]');
const blockCurrency =  document.querySelector('section.currency');

btnsCurrency.forEach(() => {
    document.body.onclick = (e) => {
        e.preventDefault();
        // console.log(e.target);
        // console.log(e.currentTarget);
        if(e.target.dataset.currency) {
            let nameCurrency = e.target.dataset.title;
            blockCurrency.append(`Ви вибрали валюту: ${nameCurrency}`);
        }
    }
})

// ---------------------- Input вивести значення з інпута на сторінку ---------
//const inptUserName = document.getElementById('user-name');
//const blockInptInner = document.getElementById('input_inner');

//inptUserName.addEventListener('input', (e) => {
    //blockInptInner.append(e.target.value);
//})

// ----- ДЗ ------
// 1. Виводити з інпуту на сторінку тільки нововведений символ, без того що був раніше введений
// 2. Зробити Кнопку Clear, яка буде читстит і дані в інпут і те що вивелось

const inptUserName = document.getElementById('user-name');
const blockInptInner = document.getElementById('input_inner');
const btnClear = document.querySelector('#input_inner button'); // Знаходимо кнопку Clear всередині блоку

// 1. Виводити тільки нововведений символ
inptUserName.addEventListener('input', (e) => {
    // Отримуємо тип введення (чи це додавання тексту)
    // data містить символ, який щойно ввели
    const lastChar = e.data;

    if (lastChar) {
        // Створюємо окремий елемент span, щоб бачити кожен символ окремо
        const charSpan = document.createElement('span');
        charSpan.textContent = lastChar;
        charSpan.classList.add('new-char'); // Можна додати стилі в CSS
        
        blockInptInner.append(charSpan);
    }
});

// 2. Кнопка Clear: чистить інпут та виведені символи
btnClear.addEventListener('click', () => {
    // Очищаємо поле введення
    inptUserName.value = '';
    
    // Видаляємо всі додані символи (span), які ми нагенерували
    const spans = blockInptInner.querySelectorAll('.new-char');
    spans.forEach(span => span.remove());    
    
});

//1.Створити HTML-сторінку для відображення/редагування тексту. 
// При відкритті сторінки текст відображається за допомогою тега div. 
// При натисканні Ctrl + E, замість div з'являється textarea з тим 
// же текстом, який тепер можна редагувати. При натисканні Ctrl + S, 
// замість textarea з'являється div з уже зміненим текстом. 
// Не забудь вимкнути поведінку за замовчуванням для цих поєднань клавіш.

//1. Редактор тексту (Ctrl+E / Ctrl+S)
const container = document.getElementById('editable-container');
let isEditing = false;

document.addEventListener('keydown', function(e) {
    // Ctrl + E (Edit)
    if (e.ctrlKey && (e.key === 'e' || e.key === 'E')) {
        e.preventDefault(); //блокує стандартне збереження сторінки браузером або пошук
        if (!isEditing) {
            const div = document.getElementById('text-display');
            const textarea = document.createElement('textarea');
            textarea.id = 'text-edit';
            textarea.value = div.innerText;
            textarea.style.width = '100%';
            textarea.style.height = '100px';
            
            container.replaceChild(textarea, div);
            textarea.focus();
            isEditing = true;
        }
    }

    // Ctrl + S (Save)
    if (e.ctrlKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        if (isEditing) {
            const textarea = document.getElementById('text-edit');
            const div = document.createElement('div');
            div.id = 'text-display';
            div.innerText = textarea.value;
            
            container.replaceChild(div, textarea);
            isEditing = false;
        }
    }
});

//2. Сортування таблиці
document.querySelector('#sort-table thead').addEventListener('click', (e) => {
    const th = e.target.closest('th');
    if (!th) return;
    
    const table = th.closest('table');
    const tbody = table.querySelector('tbody');
    const rowsArray = Array.from(tbody.rows);
    const index = th.cellIndex;
    const type = th.dataset.type;

    rowsArray.sort((rowA, rowB) => {
        const contentA = rowA.cells[index].innerText;
        const contentB = rowB.cells[index].innerText;

        if (type === 'number') {
            return parseFloat(contentA) - parseFloat(contentB);
        }
        return contentA.localeCompare(contentB);
    });

    tbody.append(...rowsArray);
});

//3. Блок зі зміною розміру (Resizable)
const box = document.getElementById('resizable-box');
const handle = document.getElementById('resize-handle');

handle.addEventListener('mousedown', function(e) {
    e.preventDefault();
    
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResize);

    function resize(e) {
        // Вираховуємо нову ширину та висоту відносно положення курсора та координат блоку
        const width = e.pageX - box.getBoundingClientRect().left;
        const height = e.pageY - box.getBoundingClientRect().top;
        
        if (width > 50) box.style.width = width + 'px';
        if (height > 50) box.style.height = height + 'px';
    }

    function stopResize() {
        window.removeEventListener('mousemove', resize);
        window.removeEventListener('mouseup', stopResize);
    }
});
