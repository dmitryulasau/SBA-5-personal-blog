# Interactive Personal Blog Platform

## [Live Demo](https://dmitryulasau.github.io/SBA-5-personal-blog/)

## About the project

A simple personal blog where you can write down your ideas. You can create a posts with a title and some text, edit or delete it. Posts are saved in the browser, so they're still there after refreshing or closing the page.

## Styling

I used Bootstrap for the layout and components (cards, form, buttons) and added a few custom CSS files. I wanted it to stay clean and simple, and it works on both desktop and mobile screens.

## How to run it

Download or clone the project and open `index.html` in your browser.

## What I learned

The hardest part was `Edit` button. I had to figure out how to reuse the same form for both creating and editing, so I used a variable to track which post is being edited. I also learned that localStorage only saves strings, so I had to use `JSON.stringify` to save and `JSON.parse` to load. 


### Questions?

[Dmitry Ulasau](https://github.com/dmitryulasau)
