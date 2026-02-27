const monthYearDisplay = document.getElementById('month-year');
const daysGrid = document.getElementById('calendar-days-grid');
const prevBtn = document.querySelector('.prev-month');
const nextBtn = document.querySelector('.next-month');


const monthSelect = document.getElementById('month-select');
const yearSelect = document.getElementById('year-select');

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
];


function populateSelects() {
    months.forEach((month, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = month;
        monthSelect.appendChild(option);
    });

    const startYear = currentYear - 30;
    const endYear = currentYear + 20;
    for (let year = startYear; year <= endYear; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }
}

function updateSelects() {
    monthSelect.value = currentMonth;
    yearSelect.value = currentYear;
}



function renderCalendar() {
    daysGrid.innerHTML = '';

    monthYearDisplay.textContent = `${months[currentMonth]} ${currentYear}`;
    updateSelects(); 

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    
    const today = new Date();
    const isCurrentMonth = today.getMonth() === currentMonth && today.getFullYear() === currentYear;

    for (let i = firstDayOfMonth; i > 0; i--) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day', 'inactive');
        dayDiv.textContent = daysInPrevMonth - i + 1;
        daysGrid.appendChild(dayDiv);
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        dayDiv.textContent = i;
     
        if (isCurrentMonth && i === today.getDate()) {
            dayDiv.classList.add('today');
        }

        dayDiv.addEventListener('click', () => {
            document.querySelectorAll('.selected-date').forEach(d => d.classList.remove('selected-date'));
            dayDiv.classList.add('selected-date');
            console.log(`Selected: ${months[currentMonth]} ${i}, ${currentYear}`);
        });

        daysGrid.appendChild(dayDiv);
    }
    
    
    const totalDaysDisplayed = firstDayOfMonth + daysInMonth;
    const remainingCells = 42 - totalDaysDisplayed;
    
    let nextDay = 1;
    for (let i = 0; i < remainingCells && totalDaysDisplayed + i < 42; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day', 'inactive');
        dayDiv.textContent = nextDay++;
        daysGrid.appendChild(dayDiv);
    }
}


window.jumpToDate = function() {
    currentMonth = parseInt(monthSelect.value);
    currentYear = parseInt(yearSelect.value);
    renderCalendar();
}

prevBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

populateSelects(); 
renderCalendar(); 