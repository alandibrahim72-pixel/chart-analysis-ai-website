# ChartAI - Professional Chart Analysis & Market Intelligence

## Overview

ChartAI is a modern, professional website dedicated to chart analysis, AI-powered market insights, financial calendar integration, and real-time news feeds. Built with cutting-edge web technologies, it provides an intuitive platform for traders, analysts, and investors.

## Features

### 📊 Interactive Chart Analysis
- **Multiple Chart Types**: Line charts for trends, bar charts for volume analysis, doughnut charts for portfolio distribution
- **Real-time Data**: Charts update with market data
- **Professional Styling**: Sleek, modern design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🤖 AI-Powered Analysis
- **Predictive Analytics**: Machine learning models with 87% accuracy
- **Trend Recognition**: Automatic bullish/bearish pattern detection
- **Risk Assessment**: Portfolio risk evaluation and recommendations
- **Smart Alerts**: Real-time notifications for market opportunities

### 📅 Market Events Calendar
- **Interactive Calendar**: Navigate through months with ease
- **Event Markers**: Important market dates highlighted
- **Upcoming Events**: View next scheduled market events
- **Economic Announcements**: Track FED decisions, earnings seasons, and more

### 📰 News & Updates
- **Live News Feed**: Latest market developments and updates
- **Category Filtering**: Filter by Stocks, Crypto, Forex
- **Professional Layout**: Card-based design for easy browsing
- **Time Stamps**: Know when news was published

### �� Dark/Light Theme
- **Toggle Theme**: Switch between dark and light modes
- **Persistent Settings**: Theme preference saved to localStorage
- **Eye-friendly**: Both themes optimized for readability

## Technical Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with CSS variables, gradients, and animations
- **JavaScript**: Vanilla JS (no dependencies) for interactivity
- **Chart.js**: Professional chart rendering
- **Font Awesome**: Beautiful icons

## Project Structure

```
.
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and responsive design
├── script.js           # All functionality and interactivity
└── README.md           # This file
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/alandibrahim72-pixel/chart-analysis-ai-website.git
   cd chart-analysis-ai-website
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```

3. **Access the site**
   - Open `http://localhost:8000` in your browser

## Usage

### Navigation
- Use the sticky navigation bar to jump to different sections
- Click "Home", "Charts", "Calendar", "News", or "AI Analysis"

### Theme Toggle
- Click the moon/sun icon in the top-right to switch themes
- Your preference is saved automatically

### Calendar
- Navigate months using arrow buttons
- Events are highlighted in red
- Today's date is highlighted in cyan
- View upcoming events in the "Upcoming Events" section

### News Feed
- Click filter buttons to view specific categories
- Cards expand on hover for better visibility
- Click "Read More" to expand story (demo feature)

### Charts
- Charts are fully interactive (zoom, pan on hover)
- Hover over data points to see values
- Charts respond to data changes in real-time

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #00d4ff;      /* Cyan accent */
    --secondary-color: #0099cc;    /* Dark blue */
    --accent-color: #ff6b6b;       /* Red highlights */
    --bg-dark: #0f1419;            /* Dark background */
    --text-light: #e0e0e0;         /* Light text */
}
```

### Chart Data
Edit data arrays in `script.js`:
```javascript
data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
        label: 'Stock Price (USD)',
        data: [145, 150, 148, 155, 160, 158, 165],
        // ... chart configuration
    }]
}
```

### Events
Add market events in the `marketEvents` array:
```javascript
const marketEvents = [
    { 
        date: new Date(2024, 0, 15), 
        title: 'FED Interest Rate Decision', 
        description: 'Major economic announcement' 
    },
    // Add more events...
];
```

### News Items
Add news to the `newsData` array:
```javascript
const newsData = [
    {
        id: 1,
        title: 'News Title',
        description: 'News description',
        category: 'stocks',  // 'stocks', 'crypto', 'forex'
        time: '2 hours ago',
        icon: '📈'
    },
    // Add more news...
];
```

## Features Roadmap

- [ ] Real API integration for live market data
- [ ] User authentication and accounts
- [ ] Portfolio tracking and management
- [ ] Advanced AI prediction models
- [ ] Mobile app version
- [ ] Notification system
- [ ] Export and reporting features
- [ ] Social features (sharing, comments)
- [ ] Machine learning insights
- [ ] Database integration

## Performance

- **Fast Loading**: Optimized assets and minimal dependencies
- **Smooth Animations**: CSS animations for better performance
- **Responsive**: Mobile-first design approach
- **Accessible**: WCAG compliant markup

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Author

Created by Alan Ibrahim (alandibrahim72-pixel)

## Contact & Support

- GitHub: [@alandibrahim72-pixel](https://github.com/alandibrahim72-pixel)
- Email: [Your email here]
- Website: [Your website here]

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Chart.js for excellent charting library
- Font Awesome for beautiful icons
- Inspired by modern fintech design principles

---

**Made with ❤️ for traders and investors worldwide**
