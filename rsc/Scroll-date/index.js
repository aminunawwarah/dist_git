function createScrollDateContainer(id, min, max) {
    const scrollDateContainer = document.getElementById(id);
    const dateInput = document.createElement('input');

    if (!scrollDateContainer) {
        console.warn(`Could not find an element with the ID "${id}" in the DOM.`);
        return;
    }

    dateInput.id = `${id}-date-input`;
    dateInput.setAttribute('class', 'date-input');
    dateInput.readOnly = true;
    dateInput.placeholder = 'Click to set the date';

    dateInput.addEventListener('click', () => openBoxesOverlay(id));
    scrollDateContainer.appendChild(dateInput);

    createBoxesContainerOverlay(id);
    createBoxesContainer(id);
    createBoxes(id);
    createScrollsContainerOverlay(id);
    createScrollBoxes(id);
    createDaysScroll(id);
    createMonthsScroll(id);
    createYearsScroll(id, min, max);
    addBoxesClickEvents(id);
    addScrollBoxesClickEvents(id);
}

function createBoxesContainerOverlay(id) {
    const boxesContainerOverlay = document.createElement('div');

    boxesContainerOverlay.id = `${id}-boxes-container-overlay`;
    boxesContainerOverlay.setAttribute('class', 'boxes-container-overlay');
    document.getElementById(id).appendChild(boxesContainerOverlay);
}

function createBoxesContainer(id) {
    const boxesContainer = document.createElement('div');
    
    boxesContainer.id = `${id}-boxes-container`;
    boxesContainer.setAttribute('class', 'boxes-container');

    document.getElementById(`${id}-boxes-container-overlay`).appendChild(boxesContainer);
}

function createBoxes(id) {
    const boxes = document.createElement('div');
    const dayBox = document.createElement('p');
    const monthBox = document.createElement('p');
    const yearBox = document.createElement('p');
    const applyButton = document.createElement('button');
    
    const date = new Date();

    boxes.setAttribute('class', 'boxes');
    dayBox.setAttribute('class', 'day-number');
    monthBox.setAttribute('class', 'month-number');
    yearBox.setAttribute('class', 'year-number');

    dayBox.id = `${id}-day-box`;
    monthBox.id = `${id}-month-box`;
    yearBox.id = `${id}-year-box`;
    applyButton.id = `${id}-apply-box`;

    dayBox.innerText = (date.getDate().toString().length < 2) ? `0${date.getDate()}` : date.getDate().toString();
    monthBox.innerText = ((date.getMonth() + 1).toString().length < 2) ? `0${date.getMonth() + 1}` : (date.getMonth() + 1).toString();
    yearBox.innerText = date.getFullYear();
    applyButton.innerText = 'Apply';

    boxes.appendChild(dayBox);
    boxes.appendChild(monthBox);
    boxes.appendChild(yearBox);

    document.getElementById(`${id}-boxes-container`).appendChild(boxes);
    document.getElementById(`${id}-boxes-container`).appendChild(applyButton);

    applyButton.addEventListener('click', () => applyDate(id));
}

function createScrollsContainerOverlay(id) {
    const scrollsContainerOverlay = document.createElement('div');

    scrollsContainerOverlay.id = `${id}-scrolls-container-overlay`;
    scrollsContainerOverlay.setAttribute('class', 'scroll-overlay');

    document.getElementById(id).appendChild(scrollsContainerOverlay);
}

function createScrollBoxes(id) {
    const scrolls = document.createElement('div');
    const scrollBoxes = document.createElement('div');

    scrolls.setAttribute('class', 'scrolls');
    scrolls.id = `${id}-scrolls`;
    scrollBoxes.id = `${id}-scroll-boxes`;
    scrollBoxes.setAttribute('class', 'scroll-boxes');

    scrolls.appendChild(scrollBoxes);
    document.getElementById(`${id}-scrolls-container-overlay`).appendChild(scrolls);
}

function createDaysScroll(id) {
    const date = new Date();
    const days = document.createElement('div');

    //(new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate())
    for (var i = 1; i <= 31; i++) {
        const day = document.createElement('p');

        day.innerText = (i.toString().length) < 2 ? `0${i}` : i.toString();
        day.setAttribute('class', 'day-number');

        days.appendChild(day);
    }

    days.id = `${id}-days-scroll`;
    days.setAttribute('class', 'days');
    document.getElementById(`${id}-scroll-boxes`).appendChild(days);
    
    validateDay(id);
}

function createMonthsScroll(id) {
    const months = document.createElement('div');

    for (var i = 1; i <= 12; i++) {
        const month = document.createElement('p');

        month.innerText = (i.toString().length) < 2 ? `0${i}` : i.toString();
        month.setAttribute('class', 'month-number');
        
        months.appendChild(month);
    }

    months.id = `${id}-months-scroll`;
    months.setAttribute('class', 'months');
    document.getElementById(`${id}-scroll-boxes`).appendChild(months);
}

function createYearsScroll(id, min, max) {
    const years = document.createElement('div');

    if ((min < 1960 || min > 2060) || (max > 2060 || max < 1960)) {
        throw new Error('The year is out of range. The min or the max value must not be less than 1960 and not greater that 2060.');
    }

    if (min > max) {
        throw new Error ('The min value must be less than the max value.');
    }

    for (var i = min; i <= max; i++) {
        const year = document.createElement('p');

        year.innerText = i;
        year.setAttribute('class', 'year-number');

        years.appendChild(year);
    }

    years.id = `${id}-years-scroll`;
    years.setAttribute('class', 'years');
    document.getElementById(`${id}-scroll-boxes`).appendChild(years);    
}

function addBoxesClickEvents(id) {
    document.getElementById(`${id}-day-box`).addEventListener('click', () => {
        const daysScroll = document.getElementById(`${id}-days-scroll`);

        openScrollsOverlay(id);
        daysScroll.style.visibility = 'visible';
        daysScroll.style.height = '17.8rem';
        daysScroll.style.opacity = 1;
    });

    document.getElementById(`${id}-month-box`).addEventListener('click', () => {
        const monthsScroll = document.getElementById(`${id}-months-scroll`);

        openScrollsOverlay(id);
        monthsScroll.style.visibility = 'visible';
        monthsScroll.style.height = '17.8rem';
        monthsScroll.style.opacity = 1;
    });

    document.getElementById(`${id}-year-box`).addEventListener('click', () => {
        const yearsScroll = document.getElementById(`${id}-years-scroll`);

        openScrollsOverlay(id);
        yearsScroll.style.visibility = 'visible';
        yearsScroll.style.height = '17.8rem';
        yearsScroll.style.opacity = 1;
    });
}

function addScrollBoxesClickEvents(id) {
    const daysScroll = document.getElementById(`${id}-days-scroll`);
    const monthsScroll = document.getElementById(`${id}-months-scroll`);
    const yearsScroll = document.getElementById(`${id}-years-scroll`);
    const daysScrollBoxes = document.querySelectorAll(`#${id}-days-scroll .day-number`);
    const monthsScrollBoxes = document.querySelectorAll(`#${id}-months-scroll .month-number`);
    const yearsScrollBoxes = document.querySelectorAll(`#${id}-years-scroll .year-number`);

    daysScrollBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            document.getElementById(`${id}-day-box`).innerText = e.target.innerText;
            daysScroll.style.height = '6rem';
            daysScroll.style.opacity = 0;
            daysScroll.style.visibility = 'hidden';
    
            closeScrollsOverlay(id);
        });
    });

    monthsScrollBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            document.getElementById(`${id}-month-box`).innerText = e.target.innerText;
            monthsScroll.style.height = '6rem';
            monthsScroll.style.opacity = 0;
            monthsScroll.style.visibility = 'hidden';
    
            validateDay(id);
            closeScrollsOverlay(id);
        });
    });

    yearsScrollBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            document.getElementById(`${id}-year-box`).innerText = e.target.innerText;
            yearsScroll.style.height = '6rem';
            yearsScroll.style.opacity = 0;
            yearsScroll.style.visibility = 'hidden';
    
            validateDay(id);
            closeScrollsOverlay(id);
        });
    });
}

function openScrollsOverlay(id) {
    const scrollsOverlay = document.getElementById(`${id}-scrolls-container-overlay`);

    scrollsOverlay.style.zIndex = 1;
    scrollsOverlay.style.opacity = 1;
}

function closeScrollsOverlay(id) {
    const scrollsOverlay = document.getElementById(`${id}-scrolls-container-overlay`);

    scrollsOverlay.style.zIndex = -1;
    scrollsOverlay.style.opacity = 0;   
}

function openBoxesOverlay(id) {
    const boxesOverlay = document.getElementById(`${id}-boxes-container-overlay`);
    
    boxesOverlay.style.zIndex = 1;
    boxesOverlay.style.opacity = 1;
}

function closeBoxesOverlay(id) {
    const boxesOverlay = document.getElementById(`${id}-boxes-container-overlay`);
    
    boxesOverlay.style.zIndex = -1;
    boxesOverlay.style.opacity = 0;
}

function validateDay(id) {
    const month = Number(document.getElementById(`${id}-month-box`).innerText);
    const year = Number(document.getElementById(`${id}-year-box`).innerText);
    const lastMonthDay = new Date(year, month, 0).getDate();
    const daysScrollBoxes = document.querySelectorAll(`#${id}-days-scroll .day-number`);
    const currentDayBox = document.getElementById(`${id}-day-box`);
    const currentDayText = document.getElementById(`${id}-day-box`).textContent;
    const difference = 31 - lastMonthDay;
    const startIndex = 31 - difference;

    daysScrollBoxes.forEach(box => box.style.display = 'flex');

    if (lastMonthDay < Number(currentDayText)) {
        currentDayBox.textContent = lastMonthDay;
    }

    for (var i = startIndex; i < daysScrollBoxes.length; i++) {
        daysScrollBoxes[i].style.display = 'none';
    }
}

function applyDate(id) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayBoxText = document.getElementById(`${id}-day-box`).textContent;
    const monthBoxText = document.getElementById(`${id}-month-box`).textContent;
    const yearBoxText = document.getElementById(`${id}-year-box`).textContent;
    const dateInput = document.getElementById(`${id}-date-input`);

    dateInput.value = `${dayBoxText}-${months[Number(monthBoxText) - 1]}-${yearBoxText}`;
    closeBoxesOverlay(id);
}