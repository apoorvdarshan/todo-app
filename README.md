# ⚡ Harry Potter–themed to-do app

A scratchpad for quick tasks, styled in Hogwarts house colors and built with HTML, CSS, and vanilla JavaScript.

[Open the live demo](https://todo-app.apoorvdarshan.com) · [View the source](https://github.com/apoorvdarshan/todo-app)

Type `Return library books` and click **Add Task**. Your task appears below **Eat** and **Sleep**. Click **Delete** beside any task to make it disappear.

**Reloading resets the list.** Tasks live only on the current page. The app never sends task text to a server.

![Animated preview of the Hogwarts-themed task list with gold lettering and green Delete buttons](https://github.com/user-attachments/assets/b82e14ec-e295-4d23-bf91-4950feeca551)

## Run locally

```sh
git clone https://github.com/apoorvdarshan/todo-app.git
cd todo-app
```

Open `index.html` in your browser. No build step or local server is required. The fonts and background pattern load from the web.

## How it works

- [index.html](index.html) defines the input, **Add Task** button, and two starter tasks.
- [style.css](style.css) pairs Hufflepuff gold with Ravenclaw blue and animates each new task as it appears.
- [app.js](app.js) creates a list item and clears the input on each addition. A single click listener on the list handles **Delete** for both starter tasks and newly added ones.

The live demo uses local storage to remember the day of your last counted visit. The visitor counter stays off when you open the file locally.

Made by [Apoorv Darshan](https://github.com/apoorvdarshan) · [MIT License](LICENSE)
