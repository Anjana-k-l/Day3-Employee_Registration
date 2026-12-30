# Day 3 - Employee Registration Form with Advanced Validation

## Project Overview

This project is an Employee Registration Form developed using HTML5, CSS3 and JavaScript as part of the 30-Day Full Stack Development Program.

The application provides a structured employee registration interface with advanced client-side validation, dynamic dropdown management, file upload validation and employee information preview.

The project focuses on JavaScript fundamentals, DOM manipulation, event handling, form validation and browser Local Storage.

## Technologies Used

- **HTML5** – Form structure and input elements.
- **CSS3** – Styling, layouts, Flexbox, CSS Grid and responsive design.
- **JavaScript (ES6+)** – Form validation, event handling and dynamic functionality.
- **DOM Manipulation** – Accessing and updating HTML elements dynamically.
- **Git** – Version control and source code management.
- **GitHub** – Repository hosting and project management.
- **Local Storage** – Storing employee registration details in the browser.

## Features

1. Employee personal information.
2. Employment information.
3. Department-based dynamic designation dropdown.
4. Dependent Country, State and City dropdowns.
5. Technical skills selection using multiple checkboxes.
6. Email address format validation.
7. Mobile number format validation.
8. Minimum employee age validation (18 years).
9. Date of joining validation.
10. Mandatory field validation.
11. Profile picture upload (JPG/PNG, maximum 2 MB).
12. Resume upload (PDF, maximum 5 MB).
13. Profile picture preview before submission.
14. Remove and replace uploaded files.
15. Individual inline validation messages.
16. Employee details preview after successful submission.
17. Local Storage integration (excluding uploaded file contents).
18. Responsive user interface for mobile, tablet and desktop.
19. Form reset functionality.
20. Success and error message handling.

## Technical Implementation

### 1. HTML5

- Semantic HTML elements.
- Form elements and input types.
- Labels and input associations.
- Radio buttons and checkboxes.
- Dropdown lists using select and option.
- File input elements.
- Textarea for address information.

### 2. CSS3

- CSS Grid for form layouts.
- Flexbox for alignment and spacing.
- CSS selectors and reusable classes.
- Input focus and hover effects.
- Validation error styling.
- Media queries for responsive design.
- Consistent colors, typography and spacing.

### 3. JavaScript

- Variables using `let` and `const`.
- Functions and reusable validation methods.
- Conditional statements (`if`, `else`).
- Array methods such as `forEach()`, `map()` and `some()`.
- DOM methods such as `getElementById()` and `querySelector()`.
- Event handling using `addEventListener()`.
- Regular expressions for email and mobile validation.
- Date objects for age and date validation.
- Dynamic HTML element creation using `createElement()`.
- File validation using file type and file size properties.
- Profile picture preview using `URL.createObjectURL()`.
- Browser Local Storage using `localStorage.setItem()` and `localStorage.getItem()`.
- JSON methods using `JSON.stringify()` and `JSON.parse()`.

## Form Validation

The application implements client-side validation for:

- Required employee information.
- Valid email address format.
- Valid mobile number format.
- Employee age of at least 18 years.
- Date of joining not earlier than date of birth.
- Mandatory gender selection.
- Department and designation selection.
- Employment type selection.
- At least one technical skill selection.
- Mandatory address and location selection.
- JPG/PNG profile picture with a maximum size of 2 MB.
- PDF resume with a maximum size of 5 MB.

Individual validation messages are displayed below the corresponding fields. Form submission is prevented when validation fails.

## Project Structure

```text
Day3-Employee-Registration/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── screenshots/
│
├── README.md
│
└── .gitignore
```


## How to Run the Project

### Prerequisites

- Visual Studio Code.
- Google Chrome or another modern web browser.
- Git installed on your system.
- Live Server extension in VS Code.

### Setup Instructions

**Step 1: Clone the Repository**

```bash
git clone https://github.com/Anjana-k-l/Day3-Employee_Registration.git
```

**Step 2: Navigate to the Project Folder**

```bash
cd Day3-Employee_Registration
```

**Step 3: Open the Project**

Open the project folder in Visual Studio Code.

**Step 4: Install Live Server**

Install the Live Server extension from the VS Code Extensions marketplace.

**Step 5: Run the Application**

Right-click `index.html` and select **Open with Live Server**.

**Step 6: Test the Application**

Open the application in your browser and test the registration form, validation messages, dynamic dropdowns and file uploads.

## Storage

Employee registration details are stored in the browser's Local Storage.

- Employee information is converted into JSON format.
- Submitted employee details are stored using `localStorage.setItem()`.
- Existing employee information can be retrieved using `localStorage.getItem()`.
- Uploaded profile picture and resume contents are excluded from Local Storage.
- Only the uploaded file names are retained.

## Testing

The following scenarios are tested:

- Empty form submission.
- Invalid email and mobile number.
- Age below 18 years.
- Invalid date selection.
- Missing dropdown selections.
- No technical skills selected.
- Unsupported image and resume formats.
- Files exceeding the specified size limits.
- Dynamic designation updates.
- Dependent location dropdown updates.
- Successful form submission.
- Local Storage data persistence.
- Form reset functionality.

## Author

**Anjana**

## Program

30-Day Full Stack Development Program

**Assignment:** Day 3 – Employee Registration Form with Advanced Validation

**Technologies:** HTML5, CSS3, JavaScript, Git and GitHub
