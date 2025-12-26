# SpaceX API - Launch Explorer

A complete web application that interacts with the SpaceX API to display launches, rockets, ships, and mission details.

## 📁 Project Structure

This project uses exactly **3 files** as required:

- `index.html` - Main HTML structure
- `style.css` - All styling (no inline CSS)
- `script.js` - All JavaScript logic (no inline JavaScript)

## 🌐 SpaceX API Details

### Base URL
```
https://api.spacexdata.com/v4/
```

### Endpoints Used
1. `/launches/upcoming` - Get upcoming SpaceX launches
2. `/launches/past` - Get past SpaceX launches
3. `/rockets` - Get all SpaceX rockets
4. `/ships` - Get all SpaceX ships

### Authentication
✅ None required - This is a public API

### Sample JSON Response Fields Used
- Launch name
- Date (UTC)
- Rocket ID
- Details
- Links (images)

## 🚀 Features

✅ **Display Upcoming Launches** - View all upcoming SpaceX launches  
✅ **Display Past Launches** - View historical launches with images  
✅ **Display Rockets** - Browse all SpaceX rockets with details  
✅ **Display Ships** - View SpaceX ships and vessels  
✅ **Search Functionality** - Search across launches, rockets, and ships  
✅ **Image Gallery** - Grid gallery showing images from past launches  
✅ **Dark Mode** - Toggle between light and dark themes  
✅ **Responsive Design** - Works on desktop and mobile devices  
✅ **Error Handling** - Comprehensive error messages and validation  
✅ **Loading States** - Visual feedback during API calls  

## 🖥️ How to Run

1. **Clone or download** this repository
2. **Open `index.html`** in a modern web browser
3. **No server required** - Works directly from file system
4. **Internet connection required** - For API calls

### Alternative: Using a Local Server

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Then open http://localhost:8000 in your browser
```

## 📋 Usage

1. **Filter by Category**: Click any filter button (Upcoming Launches, Past Launches, Rockets, Ships)
2. **Search**: Enter a search term and click Search or press Enter
3. **Dark Mode**: Click the moon/sun icon in the header to toggle dark mode
4. **View Details**: Browse cards and image galleries for detailed information

## 🛠️ Technical Implementation

### API Functions
- `fetchSpaceXData(endpoint)` - Generic API request function
- `fetchUpcomingLaunches()` - Fetch upcoming launches
- `fetchPastLaunches()` - Fetch past launches
- `fetchRockets()` - Fetch all rockets
- `fetchShips()` - Fetch all ships
- `searchSpaceXData(query)` - Search across all data types

### DOM Manipulation Functions
- `renderLaunches()` - Display launch cards
- `renderRockets()` - Display rocket cards
- `renderShips()` - Display ship cards
- `renderImageGallery()` - Display image grid
- `renderSearchResults()` - Display search results

### Utility Functions
- Input validation and trimming
- Date formatting
- Text truncation
- Loading state management
- Error handling

### Error Handling
✅ No results found  
✅ Invalid input validation  
✅ Failed API call handling  
✅ Loading messages  
✅ Button state management  

## 🎨 CSS Features

- **Card Layout** - Responsive card grid for launches, rockets, and ships
- **Grid Gallery** - Image gallery with hover effects
- **Responsive Images** - Images adapt to container size
- **Hover Effects** - Interactive card and image hover states
- **Custom Color Theme** - Consistent color scheme throughout
- **Dark Mode** - Complete dark theme support

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop screens (1200px+)
- Tablets (768px - 1200px)
- Mobile devices (< 768px)

## ✅ Requirements Checklist

- [x] Exactly 3 files (index.html, style.css, script.js)
- [x] No inline CSS or JavaScript
- [x] Uses functions (no giant script)
- [x] Separate API, DOM, and utility functions
- [x] No duplicated code
- [x] Uses SpaceX API v4
- [x] At least 3 endpoints used
- [x] fetch() with async/await
- [x] try...catch error handling
- [x] HTTP error handling
- [x] Reusable API functions
- [x] Shows upcoming launches
- [x] Shows rockets, ships, mission details
- [x] Displays images from past launches
- [x] Search functionality
- [x] Filter buttons
- [x] Card layout
- [x] Grid gallery
- [x] Error handling
- [x] Input validation
- [x] Loading states
- [x] Responsive design
- [x] Code comments
- [x] Footer with credit

## 📝 Code Comments

All functions include clear comments explaining:
- Purpose and functionality
- Parameters and return values
- API endpoints and usage
- DOM manipulation logic

## 🎬 Demo Video Checklist

When creating your demo video, make sure to show:
- ✅ UI overview
- ✅ API calls in action
- ✅ Input/output functionality
- ✅ Error handling scenarios
- ✅ GitHub repository
- ✅ Code explanation

## 📄 License

This project is for educational purposes (ELEC 3 Final Project).

## 🙏 Credits

**Data provided by [SpaceX API](https://github.com/r-spacex/SpaceX-API)**

---

## ✅ Final Confirmation

**This SpaceX API project is COMPLETE and ready for ELEC 3 submission.**

All requirements have been satisfied and the project is fully functional.

