# Student Dashboard – Component Based React App

A clean, modern, and responsive Student Dashboard built with React, TypeScript, and CSS. This project demonstrates how to structure a React application using reusable functional components, TypeScript prop interfaces, and array `.map()` rendering.

## Project Overview

The Student Dashboard displays a student's personalized welcome banner, key learning statistics (Total Courses, Completed Tasks, Learning Hours), and enrolled courses with progress indicators in a dark navy and purple-accented interface that adapts across desktop, tablet, and mobile screens.

## Technologies Used

- **React 19** – Component-based UI library using functional components and hooks (`useState`)
- **TypeScript** – Strongly typed component props and data structures
- **CSS3** – Custom properties (CSS variables), Flexbox, CSS Grid, transitions, and responsive media queries
- **Vite** – Fast development server and production bundler

## Folder Structure

```text
src/
  components/
    Navbar.tsx
    WelcomeCard.tsx
    CourseCard.tsx
    StatsCard.tsx
  App.tsx
  App.css
  main.tsx
```

## Components Created

1. **`Navbar` (`src/components/Navbar.tsx`)**
   - Displays the application logo/name (`StudentHub`) and navigation links (`Home`, `Courses`, `Projects`, `Profile`).
   - Includes a responsive mobile menu toggle for smaller viewports.

2. **`WelcomeCard` (`src/components/WelcomeCard.tsx`)**
   - Displays a personalized welcome greeting and overview description.
   - Accepts `name` and `description` via props.

3. **`StatsCard` (`src/components/StatsCard.tsx`)**
   - Displays a single statistic card with an icon, title, and numeric value.
   - Accepts `title`, `value`, and `icon` via props.
   - Reused for **Total Courses** (`5`), **Completed Tasks** (`12`), and **Learning Hours** (`48`).

4. **`CourseCard` (`src/components/CourseCard.tsx`)**
   - Displays a course's title, instructor, completion status badge, progress percentage, and visual progress bar.
   - Accepts `title`, `instructor`, `progress`, and `status` via props.
   - Reused for **React.js Development** (`75%`), **Python Programming** (`60%`), and **UI/UX Design** (`90%`).

## How Props Are Used

Each component defines a TypeScript interface (for example, `CourseCardProps` or `StatsCardProps`) specifying the exact data it expects from its parent (`App.tsx`). Data flows downward from `App.tsx` into child components as JSX attributes:

```tsx
<WelcomeCard
  name="Buvaneshvaran"
  description="Track your ongoing courses, monitor learning milestones, and stay on top of your weekly goals."
/>
```

## How Reusable Components Work

Instead of repeating card markup for each statistic or course, `App.tsx` stores the data in typed arrays (`STUDENT_STATS` and `ENROLLED_COURSES`) and renders each item using `.map()` with a unique `key` prop:

```tsx
{ENROLLED_COURSES.map((course) => (
  <CourseCard
    key={course.id}
    title={course.title}
    instructor={course.instructor}
    progress={course.progress}
    status={course.status}
  />
))}
```

This keeps the JSX concise, avoids duplicated markup, and makes adding or updating cards as simple as editing the data array.

## Installation and Execution

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```
