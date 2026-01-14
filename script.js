// Life Calendar 2026 - JavaScript

// Get current date (2026-01-14 based on system time)
const currentDate = new Date('2026-01-14T12:48:23+05:30');
const currentYear = 2026;

// Calculate day of year
function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
}

// Get total days in year (2026 is not a leap year)
function getDaysInYear(year) {
    return ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) ? 366 : 365;
}

// Initialize calendar
function initCalendar() {
    const calendarGrid = document.getElementById('calendar');
    const dayInfo = document.getElementById('dayInfo');
    
    const totalDays = getDaysInYear(currentYear);
    const currentDayOfYear = getDayOfYear(currentDate);
    
    // Update day info
    dayInfo.textContent = `Day ${currentDayOfYear} of ${totalDays}`;
    
    // Create all 365 dots
    for (let day = 1; day <= totalDays; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'day';
        dayElement.setAttribute('data-day', day);
        dayElement.setAttribute('role', 'button');
        dayElement.setAttribute('tabindex', '0');
        dayElement.setAttribute('aria-label', `Day ${day} of ${totalDays}`);
        
        // Determine the state of each day
        if (day < currentDayOfYear) {
            dayElement.classList.add('past');
            dayElement.setAttribute('aria-label', `Day ${day} - Past`);
        } else if (day === currentDayOfYear) {
            dayElement.classList.add('today');
            dayElement.setAttribute('aria-label', `Day ${day} - Today`);
        } else {
            dayElement.classList.add('future');
            dayElement.setAttribute('aria-label', `Day ${day} - Future`);
        }
        
        // Add click event to show date
        dayElement.addEventListener('click', () => showDayInfo(day));
        
        // Add keyboard support
        dayElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showDayInfo(day);
            }
        });
        
        calendarGrid.appendChild(dayElement);
    }
}

// Show information about a specific day
function showDayInfo(dayNumber) {
    const date = new Date(currentYear, 0, dayNumber);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const formattedDate = date.toLocaleDateString('en-US', options);
    
    const dayInfo = document.getElementById('dayInfo');
    const currentDayOfYear = getDayOfYear(currentDate);
    
    let status = '';
    if (dayNumber < currentDayOfYear) {
        status = 'Past';
    } else if (dayNumber === currentDayOfYear) {
        status = 'Today';
    } else {
        status = 'Future';
    }
    
    // Animate the info update
    dayInfo.style.opacity = '0';
    setTimeout(() => {
        dayInfo.textContent = `${formattedDate} • ${status}`;
        dayInfo.style.transition = 'opacity 250ms ease-in-out';
        dayInfo.style.opacity = '1';
    }, 150);
    
    // Reset after 3 seconds
    setTimeout(() => {
        dayInfo.style.opacity = '0';
        setTimeout(() => {
            const totalDays = getDaysInYear(currentYear);
            dayInfo.textContent = `Day ${currentDayOfYear} of ${totalDays}`;
            dayInfo.style.opacity = '1';
        }, 150);
    }, 3000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalendar);
} else {
    initCalendar();
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
