1. Title & Objective
Title: "Node.js Jumpstart: Building a Backend Weather Fetcher"

Objective: To introduce beginners to server-side JavaScript.

End Goal: Create a script that connects to a real-world API (Open-Meteo) to fetch live weather data for any city and display it in the terminal.

Why Node.js? It is the backbone of modern web development, allowing you to use one language (JavaScript) for both the frontend and the backend.


2. Quick Summary of the Technology
What is it? Node.js is a "runtime environment" that lets JavaScript run outside of a web browser. It is built on Google Chrome's V8 engine.

Where is it used? * Streaming services: Netflix uses Node.js for high-performance data handling.

Chat Apps: Real-time tools like Slack.
APIs: Building the "brains" of mobile and web apps.
Real-World Example: LinkedIn uses Node.js for their mobile backend to handle millions of simultaneous connections efficiently.


3. System Requirements
OS: Windows 10/11, macOS, or Linux (Ubuntu/Debian).
Editor: VS Code (highly recommended).
Package Manager: npm (comes bundled with Node.js).
Internet Access: Required to fetch live weather data.

4. Installation & Setup Instructions
Step 1: Install Node.js
Go to nodejs.org.
Download the LTS (Long Term Support) version.
Run the installer and click "Next" through all defaults.
Step 2: Verify Installation
Open your terminal (Command Prompt or PowerShell on Windows) and type:

Bash

node -v

npm -v


You should see version numbers (e.g., v20.x.x).

Step 3: Initialize your Project
Create a folder and set up your package.json file (the "ID card" for your project):

Bash

mkdir weather-toolkit

cd weather-toolkit

npm init -y


Step 4: Install Dependencies
We will use the node-fetch library to talk to the internet:

Bash

npm install node-fetch



5. Minimal Working Example (The Weather MVP)
Create a file named weather.js. This script fetches the current temperature in Nairobi, Kenya.

weather.js

JavaScript

// 1. Import the fetch tool

import fetch from 'node-fetch';


async function getLocalWeather() {

    // 2. The URL for a free, no-key-required Weather API (Open-Meteo)

    // Coordinates for Nairobi: -1.28, 36.82

    const url = "https://api.open-meteo.com/v1/forecast?latitude=-1.28&longitude=36.82&current_weather=true";


    try {

        console.log("Fetching weather data...");

        const response = await fetch(url);

       

        // 3. Convert the response to JSON

        const data = await response.json();


        // 4. Extract specific info

        const temp = data.current_weather.temperature;

        const wind = data.current_weather.windspeed;


        console.log("----------------------------");

        console.log(`Current Temp: ${temp}°C`);

        console.log(`Wind Speed: ${wind} km/h`);

        console.log("----------------------------");

       

    } catch (error) {

        console.error("Error fetching data:", error);

    }

}


getLocalWeather();


How to run it:

In your terminal, type:

node weather.js

Expected Output:

Plaintext

Fetching weather data...

----------------------------

Current Temp: 24.5°C

Wind Speed: 12.3 km/h

----------------------------



6. AI Prompt Journal & Reflections
Prompt 1: The Setup
"I am a total beginner using Windows. How do I install Node.js and verify it works without breaking my system path?"

Reflection: The AI warned me to restart my terminal after installation. I learned that many beginners fail here because they don't refresh their environment variables.
Prompt 2: The Code Logic
"Explain async/await in Node.js as if I am five years old. Why do I need it to fetch data?"

Reflection: The AI used a "Pizza Delivery" analogy: you order the pizza (request), you do other things while waiting (async), and you eat it only when it arrives (await). This helped me understand why the code doesn't just stop and wait.
Prompt 3: Handling Errors
"My Node.js script says 'Cannot use import statement outside a module'. How do I fix this?"

Reflection: This taught me about ES Modules. I had to add "type": "module" to my package.json file.

7. Common Issues & Fixes
Error

Cause

Fix

MODULE_NOT_FOUND

You didn't install node-fetch.

Run npm install node-fetch.

Cannot use import...

Node defaults to an older system.

Add "type": "module" to your package.json.

SyntaxError: Unexpected token

You are using an old version of Node.

Update Node.js to the latest LTS version.


8. References
Official Node.js Docs: nodejs.org/docs
Open-Meteo API (Free): open-meteo.com
NPM Registry: Search for other cool libraries. npmjs.com


