#  QA Test Report – DNV Healthcare Multi-Step Form

##  Overview

This document outlines the **testing performed** on the multi-step React form application, including:

* Test scenarios executed
* Bugs identified and resolutions
* Tools used during testing

---

##  Test Scenarios Executed

### 🔹 1. Navigation Flow

* [x] Verify user can move from Step 1 → Step 8 using **Continue**
* [x] Verify **Previous** button navigates correctly
* [x] Verify **Exit** resets or redirects correctly
* [x] Verify step count updates correctly

---

### 🔹 2. Form Input Validation

* [x] Required fields cannot be empty
* [x] Email field accepts valid format only *(basic validation implemented)*
* [x] Phone fields accept numeric input
* [x] Error messages display correctly

---

### 🔹 3. Leadership Section

* [x] “Same as Primary” checkbox copies values correctly
* [x] Copied values reflect immediately in UI
* [x] Manual override works after copying

---

### 🔹 4. Site Information (Upload)

* [x] File upload accepts only `.csv` and `.xlsx`
* [x] Invalid file types show error message
* [x] Uploaded file name is displayed
* [x] Remove file functionality works correctly

---

### 🔹 5. Services & Certifications

* [x] Checkbox selection toggles correctly
* [x] Multiple selections allowed
* [x] “Add Other Service” creates input field
* [x] User can enter and remove custom services

---

### 🔹 6. Review & Submit Page

* [x] All entered data is displayed correctly
* [x] Missing values show fallback (“-”)
* [x] Services display as chips
* [x] Uploaded file name appears correctly
* [x] Layout matches structured sections

---

### 🔹 7. Footer Actions

* [x] Save button logs draft (placeholder)
* [x] Continue triggers validation before moving forward
* [x] Disable state works when validation fails

---

##  Bugs Identified & Resolutions

### 🔴 Bug 1: Phone not auto-populating in Leadership

**Issue:**
“Same as Primary” copied name/email but not phone

**Root Cause:**
Incorrect field mapping (`primary.phone` instead of `primary.workPhone`)

**Fix:**

```js
phone: primary.workPhone
```

---

### 🔴 Bug 2: Input not updating after checkbox selection

**Issue:**
Phone field remained empty even after state update

**Root Cause:**
Used `defaultValue` instead of `value` (uncontrolled input)

**Fix:**

```jsx
value={data.phone}
```

---

### 🔴 Bug 3: Exit button missing in some steps

**Issue:**
Exit button appeared only in certain screens

**Root Cause:**
`onExit` prop not passed to Footer

**Fix:**

```jsx
<Footer onExit={handleExit} showExit={true} />
```

---

### 🔴 Bug 4: Footer layout misalignment

**Issue:**
Previous button appeared centered instead of left

**Root Cause:**
Static layout without conditional rendering

**Fix:**
Adjusted layout logic:

```jsx
showExit ? Exit : Previous (left-aligned)
```

---

### 🔴 Bug 5: Services layout broken (inline checkboxes)

**Issue:**
Checkboxes displayed in a single line instead of vertical list

**Root Cause:**
Missing flex styling

**Fix:**

```css
.checkbox {
  display: flex;
  gap: 8px;
}
```

---

### 🔴 Bug 6: Upload section UI mismatch

**Issue:**
Raw file input displayed instead of styled upload box

**Root Cause:**
Incorrect component structure

**Fix:**
Replaced with styled container + hidden input

---

### 🔴 Bug 7: Review page showing raw data

**Issue:**
Data displayed without structure

**Root Cause:**
No section-based rendering

**Fix:**
Introduced reusable components:

* Section
* Row
* Card

---

## 🛠️ Tools Used

### 🔹 Manual Testing

* Browser-based testing (Chrome)

### 🔹 Developer Tools

* Chrome DevTools (Console + Elements)
* React Developer Tools

### 🔹 Debugging

* `console.log()` for state verification
* Component inspection

---

##  Known Testing Limitations

* No automated test cases (Jest / Cypress not implemented)
* No cross-browser testing (only Chrome verified)
* No performance/load testing
* No backend validation testing

---

##  Summary

The application was tested across:

* Navigation flow
* Form validation
* Dynamic UI behavior
* Data consistency

Most issues were related to:

* State management inconsistencies
* Incorrect React patterns (controlled vs uncontrolled inputs)
* Layout structure problems

All critical functional bugs were identified and resolved.

---
