# API Search Engine

I have built an API search engine that runs in Website. It uses HTML, CSS, and JavaScript across clean separate files. Its a simple project. Anyone can use this by typing in the search box or clicking the search button to find APIs, read what they do, and go get their keys. The design is clean and simple with green colors, a centered search box, and grid cards that hold the results nicely. It has fixed API cards right inside the HTML so you see options immediately, filters them live while you type, shows a loading spinner when nothing matches or when empty search runs, and uses Gemini 2.5 Flash to find other APIs when you search for something new.

## AI Use

There is a little bit AI use in javascript, but its not much. I just used for learning new functions in javascript and connecting the Gemini API search, no overcomplicated AI code or heavy frameworks. I wanted to understand how the search, timers, loading state, and JSON response work myself so I can keep the code clean and easy to read.

## My Idea

I tried to make a simple API search engine in a browser where developers and beginners can quickly find APIs and go get their keys without digging through lots of clutter. I wanted to keep the HTML, CSS, and JS easy to read and beginner friendly, with fixed cards in HTML first so anyone opening the page sees real examples right away, and smart search with Gemini when you look for something that is not in the fixed list yet. I also wanted the layout to stay light, green-themed, and easy to customize for my own projects.

## Setup

Hi, Wanna update it? Its free. Just download the zip, Extract it all. Then Just Open it in your editor, Maybe VS-Code? Or anything you use to code in Html. Open The folder, and do whatever you want. You can add more API cards in HTML by copying a card block, change the green colors in CSS, add your Gemini API key in JS, adjust the search delay or search limit if you want, and so on.... And You might have to add a API key your own. You can get it in Google AI Studio

## My problems and strugles

For making the search work smoothly with fixed HTML cards, a 1 second wait after typing stops, loading states, and a limit of 5 searches per page load without making the code messy or changing old lines unnecessarily was hard for me. Figuring out when to show the loading box, how to reset or clear timers when typing continues, how to handle empty searches, and how to turn Gemini responses into clean cards in the grid took patience, but after so research and testing in javascript, I did it.

## Features

1. green themed search box and clean grid cards for APIs
2. fixed API cards directly in HTML with descriptions and direct links to get API keys
3. live search filtering as you type, plus a 1 second pause before searching unknown APIs
4. loading spinner when searching, when no fixed card matches, or for empty search loading
5. Gemini 3.5 Flash integration to suggest APIs for searches not in the fixed list and fit them into grid cards
6. maximum 5 searches per page load so usage stays controlled and simple
7. beginner friendly HTML, CSS, and JS structure that is easy to edit and expand

## Demo

for watching the demo, go to - https://apilibrary-kappa.vercel.app/

## Image
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9dc29610-abbd-481c-8b7e-fbc92ed3130c" />

