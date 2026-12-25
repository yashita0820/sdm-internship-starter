# PathPilot – React Routing Project

PathPilot is a small learning platform I built as part of my React internship task. The main goal was to practise routing in React and understand how different pages can work together in one application.

Users can explore courses, check individual course details, log in through a demo login page, and access their learning dashboard.

## What I Built

- A home page with navigation to other sections.
- A courses page displaying a few sample courses.
- Individual course pages that change based on the course ID.
- A login page with a basic demo login.
- A dashboard that can only be accessed after logging in.
- A logout button to end the demo session.
- A custom 404 page for invalid URLs.

## Tools & Technologies

- React
- React Router DOM
- JavaScript
- HTML and CSS
- Vite
- Local Storage

## Folder Structure

src/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── layouts/
│   ├── MainLayout.jsx
│   └── DashboardLayout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Courses.jsx
│   ├── CourseDetails.jsx
│   ├── Login.jsx
│   └── NotFound.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## React Router Features I Used

- **BrowserRouter:** To enable routing in the application.
- **Routes and Route:** To connect different URLs to their pages.
- **Link and NavLink:** For navigation between pages.
- **Outlet:** To display nested pages inside shared layouts.
- **useParams:** To get the course ID from the URL.
- **Navigate:** To redirect users when needed.
- **ProtectedRoute:** To prevent logged-out users from opening the dashboard directly.

## How to Run the Project

First, install the dependencies:

```bash
npm install
```

Then start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal to view the application.

## Demo Login

There is no backend authentication in this project. You can enter any valid email address and password to access the dashboard.

The login status is stored in browser Local Storage.

## What I Learned

While building PathPilot, I got more comfortable working with React Router. I learned how to organise pages, create nested routes, pass dynamic values through URLs, and restrict access to certain pages.

I also got some practice organising a React project into separate components, layouts, and pages.