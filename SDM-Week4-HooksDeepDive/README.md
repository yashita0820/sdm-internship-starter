
# StudySprint 📚

A simple and interactive study task tracker built using React.

StudySprint helps users organize their study goals, track completed tasks, and monitor their daily progress.

## Features

- Add new study tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by All, Pending, and Completed
- Track total, completed, and pending tasks
- View progress through a progress bar
- Save tasks using browser localStorage
- Responsive design

## React Concepts Demonstrated

### 1. useReducer

`useReducer` manages the application's task state.

A reducer function handles different actions:
- ADD_TASK: Adds a new task.
- TOGGLE_TASK: Changes a task's completion status.
- DELETE_TASK: Removes a task.

This keeps task-related state updates organized in one place.

### 2. useMemo

`useMemo` helps avoid unnecessary recalculations.

In this project, it is used for:
- Calculating total, completed, and pending tasks.
- Calculating the completion percentage.
- Filtering tasks based on the selected category.

These calculations are repeated only when their dependencies change.

### 3. Custom Hook — useLocalStorage

`useLocalStorage` is a custom hook created to reuse localStorage logic.

It:
- Loads previously saved tasks from localStorage.
- Saves updated tasks whenever the value changes.
- Helps preserve tasks after refreshing the browser.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- Lucide React

## How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal.

## Learning Outcome

This project helped me understand how React hooks can manage complex state, optimize calculations, and create reusable logic through custom hooks.
