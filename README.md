# 🏥 DNV Healthcare Multi-Step Form

##  Overview

This project is a **multi-step healthcare form application** built using **React**, based on a Figma design.

It enables users to:

* Enter organization and contact details
* Provide facility and leadership information
* Upload site data (CSV/Excel)
* Select services and certifications
* Review and submit all collected data

---

## 🚀 Features

* Multi-step navigation with **Previous / Save / Continue / Exit**
* Centralized form state using **Context API**
* Dynamic UI rendering based on user input
* File upload validation (CSV / Excel)
* Structured **Review & Submit** page
* Reusable components for consistency

---

## 🛠️ Tech Stack

* **Frontend:** React (Functional Components + Hooks)
* **State Management:** Context API
* **Styling:** CSS (Flexbox + Grid)
* **Build Tool:** Vite
* **Language:** JavaScript (ES6)

---

## 📦 Installation & Running Locally

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd multi-step-form
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
npm run dev
```

### 4. Open in browser

Visit: http://localhost:5173

---

## 🧠 Development Approach

### 1. Component-Based Architecture

Each step is isolated into its own component:

* Step1BasicDetails
* Step2Facility
* Step3Leadership
* Step4SiteInfo
* Step5Upload
* Step6Services
* Step7StepServicesSelection
* Step8Review

This improves **modularity and maintainability**.

---

### 2. Centralized State Management

All form data is stored in a global context:

```js
const { formData, setFormData } = useContext(FormContext);
```

**Benefits:**

* No prop drilling
* Data persists across steps
* Easier updates and debugging

---

### 3. Controlled Components

All inputs are controlled:

```jsx
<input
  value={formData.contact.firstName}
  onChange={(e) => updateField("firstName", e.target.value)}
/>
```

**Advantages:**

* Predictable state
* Easier validation
* Better debugging

---

### 4. Reusable Components

* `Footer.jsx` → Handles navigation
* `Input.jsx` → Standardized inputs
* Review components → Structured display

---

### 5. Conditional Rendering

UI adapts based on user input:

* Single vs Multiple locations
* File upload visibility
* Exit button per step

---

### 6. Validation Strategy

Each step validates before navigation:

```js
const validate = () => {
  if (!field) return false;
  return true;
};
```

---

## 📁 Project Structure

```text
src/
 ├── components/
 │     ├── Footer.jsx
 │     ├── Input.jsx
 │
 ├── context/
 │     ├── FormContext.jsx
 │
 ├── steps/
 │     ├── Step1BasicDetails.jsx
 │     ├── Step2Facility.jsx
 │     ├── Step3Leadership.jsx
 │     ├── Step4SiteInfo.jsx
 │     ├── Step5Upload.jsx
 │     ├── Step6Services.jsx
 │     ├── Step8Review.jsx
 │
 ├── App.jsx
 ├── main.jsx
```

---

## ⚠️ Assumptions

* No backend integration (frontend-only application)
* Static service categories (hardcoded)
* Single-user flow (no authentication)
* File uploads are not persisted to a server

---

## 🐞 Known Issues / Limitations

* [ ] No data persistence (refresh clears data)
* [ ] Basic validation only (no strict format checks)
* [ ] No backend/API integration
* [ ] Limited mobile responsiveness
* [ ] Context may become complex as form grows

---

## 🔮 Future Improvements

* [ ] Integrate backend API for submission
* [ ] Add localStorage persistence
* [ ] Improve validation (Yup / Zod)
* [ ] Enhance responsive design
* [ ] Add unit and integration tests
* [ ] Implement dynamic form schema

---

## 📷 Screenshots (Optional)

You can add screenshots like:

```
![Form Step](./screenshots/step1.png)
```

---

## 🔗 Useful Links

* [React Documentation](https://react.dev)
* [Vite Documentation](https://vitejs.dev)
* [Figma Design](#) *(add your link here)*

---

## ✅ Summary

This project demonstrates:

* Multi-step form architecture
* State management using Context API
* UI implementation from Figma
* Component reusability

It is a **strong frontend prototype**, but requires backend integration and improved validation to be production-ready.
