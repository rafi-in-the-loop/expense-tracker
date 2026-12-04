# Expense Tracker

A simple web app to keep track of daily expenses.

**Live demo:** https://rafi-in-the-loop.github.io/expense-tracker/

## Features

- Add an expense with a name and amount
- Delete any expense
- Total is calculated automatically
- Data stays after a page refresh (`localStorage`)
- Works on different screen sizes

## Built With

- HTML
- CSS
- JavaScript (no frameworks)

## Run Locally

```bash
git clone https://github.com/rafi-in-the-loop/expense-tracker.git
```

Then open `index.html` in your browser.

## What I Learned

- Handling form submission with `preventDefault()`
- Saving and loading data with `JSON.stringify` and `JSON.parse`
- Converting input values to numbers
- Removing items with `filter()`
- Using `textContent` to prevent XSS

## AI Assistance

The HTML and CSS were generated with AI. I practised JavaScript by finding and fixing bugs in AI-written code, with hints and some direct fixes from AI.

## Future Improvements

- Block empty or space-only expense names
- Edit an existing expense
- Separate daily expenses to folders inside this web-app
