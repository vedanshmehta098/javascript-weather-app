Here’s a clean, copyable `README.md` for your Weather App:

---

```markdown
# 🌦️ Weather App

A simple and responsive Weather App that allows users to search for real-time weather information by city name using the WeatherAPI.

---

## 🚀 Features

- 🔍 Search weather by city name
- 🌡️ Displays temperature in Celsius
- 🌤️ Shows weather condition with icon
- 💧 Humidity information
- 💨 Wind speed details
- ❌ Error handling for invalid inputs
- 📱 Responsive UI

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (Glassmorphism UI)
- JavaScript (Vanilla JS)
- WeatherAPI

---

## 📂 Project Structure

```

weather-app/
│
├── index.html
├── style.css
└── index.js

````

---

## ⚙️ Setup Instructions

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/weather-app.git
````

2. Navigate into the project folder:

   ```bash
   cd weather-app
   ```

3. Open `index.html` in your browser.

---

## 🔑 API Setup

This app uses **WeatherAPI**.

1. Go to: [https://www.weatherapi.com/](https://www.weatherapi.com/)
2. Sign up and get your API key
3. Replace the API key in `index.js`:

```javascript
const apiKey = "YOUR_API_KEY_HERE";
```

---

## 🧠 How It Works

* User enters a city name
* App sends a request to WeatherAPI
* Data is fetched using `fetch()`
* Weather details are dynamically rendered in the UI

---

## ⚠️ Error Handling

* Empty input → No request sent
* Invalid city → Displays "Invalid Query"
* API issues → Displays error status

---

## 📜 License

This project is open-source and free to use.

