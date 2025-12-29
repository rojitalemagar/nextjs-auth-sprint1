====================================================
Sprint 1 – Next.js Auth Frontend (Login & Register)
====================================================

Project Name:
-------------
nextjs-auth-sprint1

Description:
------------
This project is a Sprint-1 frontend implementation using Next.js (App Router).
It includes authentication-related UI pages such as Login, Register, Home,
and a dummy Dashboard. The focus of this sprint is frontend structure,
routing, component separation, and form validation using Zod.

No backend or API logic is implemented in this sprint.

----------------------------------------------------

Tech Stack:
-----------
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod (form validation)

----------------------------------------------------

Routes Implemented:
-------------------
1. /                → Home page (dummy)
2. /login           → Login page with validation
3. /register        → Registration page with validation
4. /auth/dashboard  → Dummy dashboard page after login

----------------------------------------------------

Project Structure:
------------------
app/
 ├─ page.tsx                 → Home page
 ├─ layout.tsx               → Root layout
 ├─ login/page.tsx           → Login page
 ├─ register/page.tsx        → Register page
 └─ auth/dashboard/page.tsx  → Dashboard page

components/
 ├─ auth/
 │   ├─ LoginForm.tsx
 │   └─ RegisterForm.tsx
 └─ ui/
     └─ Input.tsx

lib/
 └─ validations/
     ├─ login.schema.ts
     └─ register.schema.ts

public/
 └─ static assets (if any)

----------------------------------------------------

Validation:
-----------
- Zod is used for schema-based validation
- React Hook Form integrates Zod using zodResolver
- Errors are displayed below inputs
- Submit button is disabled until the form is valid

----------------------------------------------------

How to Run the Project:
-----------------------

Prerequisites:
- Node.js (LTS version recommended)
- npm (comes with Node.js)

Steps:
1. Open terminal in project root (where package.json exists)
2. Install dependencies:

   npm install

3. Start development server:

   npm run dev

4. Open browser and visit:

   http://localhost:3000

----------------------------------------------------

Testing Instructions:
---------------------
- Go to /login and test invalid email, short password, empty submit
- Go to /register and test password mismatch and validation errors
- Valid form submission logs data to browser console
- Dashboard page is accessible as a dummy protected route

----------------------------------------------------

Notes:
------
- This project is frontend-only as per Sprint-1 requirements
- No authentication, JWT, cookies, or API calls are implemented yet
- API integration and route protection will be done in Sprint-2

----------------------------------------------------

Reference:
----------
Layout inspiration referenced from:
https://github.com/albertmaharjan94/35-nextjs-sprint-example/tree/sprint-1

No pages or code were copied from the reference repository.

----------------------------------------------------

Author:
-------
Name: AIZENXXX
