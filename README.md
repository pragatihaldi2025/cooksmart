# CookSmart

CookSmart is a recipe-based Progressive Web Application (PWA) designed to make cooking easier and more organized. Users will be able to discover recipes, manage ingredients, plan meals, and create their own dishes.

## Main Features

- **Home:** Welcome screen with featured recipes and app navigation.
- **Recipes:** Browse and search available recipes.
- **Meal Planner:** Organize meals for the week.
- **My Pantry:** Manage available ingredients and track expiration dates.
- **Shopping List:** Organize ingredients that need to be purchased.
- **Add My Dish:** Create personal recipes and add photos.

Additional planned features include favourites, cooking mode, voice assistance, and shared shopping lists.

## Technologies

- HTML5
- CSS3
- JavaScript
- Progressive Web App (PWA)
- Web App Manifest
- Service Worker and Cache API

## PWA Features

- Installable application configuration.
- Custom application icons in 192×192 and 512×512 sizes.
- Standalone display mode.
- Service Worker for caching application files.
- Offline access to the cached application shell.

## Project Structure

```text
CookSmart/
├── assets/
│   └── icons/
│       ├── cooksmart.svg
│       ├── icon-192.png
│       └── icon-512.png
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
├── manifest.json
├── service-worker.js
└── README.md
```

## Running the Project

1. Clone or download the repository.
2. Open the project folder in Terminal.
3. Start a local server:

   `python3 -m http.server 8000`

4. Open `http://localhost:8000` in your browser.

## Development Status

The initial project structure, responsive interface, navigation, recipe browsing foundation, PWA configuration, application icons, and offline application shell have been implemented.

The remaining screens and advanced functionality are planned for upcoming development stages.