// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
    updateThemeIcon();
});

function updateThemeIcon() {
    const isDark = !body.classList.contains('light-theme');
    themeToggle.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-theme');
}
updateThemeIcon();

// Chart.js Configuration
const chartConfig = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            labels: {
                color: '#e0e0e0',
                font: { size: 12, weight: 'bold' }
            }
        }
    },
    scales: {
        y: {
            ticks: { color: '#e0e0e0' },
            grid: { color: '#2d3748' }
        },
        x: {
            ticks: { color: '#e0e0e0' },
            grid: { color: '#2d3748' }
        }
    }
};

// Line Chart - Stock Price Trend
const lineCtx = document.getElementById('lineChart')?.getContext('2d');
if (lineCtx) {
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Stock Price (USD)',
                data: [145, 150, 148, 155, 160, 158, 165],
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            ...chartConfig,
            plugins: {
                ...chartConfig.plugins,
                filler: { propagate: true }
            }
        }
    });
}

// Bar Chart - Volume Analysis
const barCtx = document.getElementById('barChart')?.getContext('2d');
if (barCtx) {
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Volume (Millions)',
                data: [2.5, 2.8, 2.3, 3.1, 2.9, 2.6, 3.5],
                backgroundColor: [
                    '#00d4ff',
                    '#0099cc',
                    '#00d4ff',
                    '#0099cc',
                    '#00d4ff',
                    '#0099cc',
                    '#00d4ff'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: chartConfig
    });
}

// Doughnut Chart - Portfolio Distribution
const doughnutCtx = document.getElementById('doughnutChart')?.getContext('2d');
if (doughnutCtx) {
    new Chart(doughnutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Stocks', 'Crypto', 'Bonds', 'Cash'],
            datasets: [{
                data: [40, 25, 20, 15],
                backgroundColor: [
                    '#00d4ff',
                    '#ff6b6b',
                    '#10b981',
                    '#f59e0b'
                ],
                borderColor: '#0f1419',
                borderWidth: 3
            }]
        },
        options: {
            ...chartConfig,
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    position: 'bottom'
                }
            }
        }
    });
}

// Calendar Functionality
const monthYear = document.getElementById('monthYear');
const calendar = document.getElementById('calendar');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const eventsList = document.getElementById('eventsList');

let currentDate = new Date();

const marketEvents = [
    { date: new Date(2024, 0, 15), title: 'FED Interest Rate Decision', description: 'Major economic announcement' },
    { date: new Date(2024, 0, 22), title: 'Earnings Season Begins', description: 'Q4 corporate earnings reports' },
    { date: new Date(2024, 1, 14), title: 'Valentine\'s Day', description: 'Market sentiment indicator' },
    { date: new Date(2024, 1, 19), title: 'Presidents Day', description: 'US Market Holiday' },
    { date: new Date(2024, 3, 1), title: 'Q1 Earnings Reports', description: 'Company quarterly results' },
    { date: new Date(2024, 4, 27), title: 'Memorial Day', description: 'US Market Holiday' }
];

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    monthYear.textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    calendar.innerHTML = '';
    
    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day disabled';
        calendar.appendChild(emptyDay);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const currentDay = new Date(year, month, day);
        const today = new Date();
        
        if (currentDay.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }
        
        const hasEvent = marketEvents.some(e => e.date.toDateString() === currentDay.toDateString());
        if (hasEvent) {
            dayElement.classList.add('event');
        }
        
        calendar.appendChild(dayElement);
    }
    
    renderUpcomingEvents();
}

function renderUpcomingEvents() {
    eventsList.innerHTML = '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const upcomingEvents = marketEvents
        .filter(e => e.date >= today)
        .sort((a, b) => a.date - b.date)
        .slice(0, 5);
    
    if (upcomingEvents.length === 0) {
        eventsList.innerHTML = '<p style="color: #999; text-align: center;">No upcoming events</p>';
        return;
    }
    
    upcomingEvents.forEach(event => {
        const eventElement = document.createElement('div');
        eventElement.className = 'event-item';
        eventElement.innerHTML = `
            <div class="event-date">${event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-description">${event.description}</div>
        `;
        eventsList.appendChild(eventElement);
    });
}

prevMonthBtn?.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn?.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

// News Feed
const newsData = [
    {
        id: 1,
        title: 'Tech Stocks Rally as AI Boom Continues',
        description: 'Major tech companies surged today as investors bet on artificial intelligence growth prospects.',
        category: 'stocks',
        time: '2 hours ago',
        icon: '📈'
    },
    {
        id: 2,
        title: 'Bitcoin Reaches New All-Time High',
        description: 'Cryptocurrency surges past $45,000 amid growing institutional adoption.',
        category: 'crypto',
        time: '4 hours ago',
        icon: '₿'
    },
    {
        id: 3,
        title: 'USD Strengthens Against Major Currencies',
        description: 'Federal Reserve policies continue to support dollar strength in forex markets.',
        category: 'forex',
        time: '6 hours ago',
        icon: '💱'
    },
    {
        id: 4,
        title: 'Market Analysis: Q1 Performance Review',
        description: 'First quarter shows mixed results with growth in technology but weakness in energy sectors.',
        category: 'stocks',
        time: '8 hours ago',
        icon: '📊'
    },
    {
        id: 5,
        title: 'Ethereum Futures Launch on Major Exchange',
        description: 'New derivative products expand cryptocurrency trading opportunities.',
        category: 'crypto',
        time: '10 hours ago',
        icon: 'Ξ'
    },
    {
        id: 6,
        title: 'Economic Data Surprises Markets',
        description: 'Better-than-expected employment figures boost investor confidence.',
        category: 'stocks',
        time: '12 hours ago',
        icon: '💼'
    }
];

const newsFeed = document.getElementById('newsFeed');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderNews(category = 'all') {
    newsFeed.innerHTML = '';
    
    const filteredNews = category === 'all' ? newsData : newsData.filter(n => n.category === category);
    
    filteredNews.forEach(news => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <div class="news-image">${news.icon}</div>
            <div class="news-content">
                <div class="news-category">${news.category.toUpperCase()}</div>
                <div class="news-title">${news.title}</div>
                <div class="news-description">${news.description}</div>
                <div class="news-footer">
                    <span class="news-time">${news.time}</span>
                    <span class="read-more">Read More →</span>
                </div>
            </div>
        `;
        newsFeed.appendChild(newsCard);
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        renderNews(button.getAttribute('data-filter'));
    });
});

renderNews();

// Smooth Scroll Behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.chart-card, .news-card, .analysis-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});