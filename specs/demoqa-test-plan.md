# DemoQA - Two Test Cases

## Application Overview

DemoQA (https://demoqa.com/) is a comprehensive automation testing practice website that provides various UI elements and scenarios for testing. It includes practice areas for elements testing, forms, alerts, windows, and more. This test plan covers two critical user workflows: form submission with validation and interactive element interactions.

## Test Scenarios

### 1. DemoQA Form and Elements Testing

**Seed:** `tests/seed.spec.ts`

#### 1.1. User fills and submits practice form with validation

**File:** `tests/demoqa/form-submission.spec.ts`

**Steps:**
  1. Navigate to https://demoqa.com/
    - expect: Page loads successfully with title containing 'DemoQA'
    - expect: Navigation menu is visible with practice modules
    - expect: Elements section is accessible
  2. Navigate to Forms section and locate the practice form
    - expect: Forms page loads successfully
    - expect: Practice form is visible with input fields
    - expect: Form contains fields for Full Name, Email, Current Address, and other inputs
  3. Fill all form fields with valid test data (name: 'John Doe', email: 'john@test.com', address: '123 Test Street')
    - expect: Full Name field accepts text input
    - expect: Email field accepts valid email format
    - expect: Current Address field accepts multi-line text
    - expect: All required fields are filled with valid data
  4. Verify all form fields have accepted the input correctly
    - expect: Form accepts and registers the input
    - expect: No validation errors are displayed for valid data
    - expect: Submit button becomes active/enabled
  5. Click the Submit button to submit the form
    - expect: Submit button is clicked successfully
    - expect: Form processing occurs (loading indication may appear)
    - expect: Success message or confirmation page is displayed
    - expect: Form submission data is confirmed
  6. Verify form submission is successful
    - expect: Form either resets or shows confirmation
    - expect: Success message indicates form was submitted
    - expect: No error messages are displayed

#### 1.2. User interacts with practice UI elements and buttons

**File:** `tests/demoqa/elements-interaction.spec.ts`

**Steps:**
  1. Navigate to https://demoqa.com/
    - expect: Page loads successfully
    - expect: Elements section is accessible from main menu
  2. Click on Elements section to access practice UI elements
    - expect: Elements page opens with various UI components visible
    - expect: Buttons, links, text fields, and other interactive elements are displayed
  3. Locate different types of buttons (Click Me, Double Click Me, Right Click Me)
    - expect: Button element is visible and clickable
    - expect: Double-click button is available
    - expect: Right-click button is available
    - expect: Click Me button shows interactive behavior
  4. Click the 'Click Me' button and verify it responds
    - expect: Button responds to click action
    - expect: Click counter or status message updates after clicking
    - expect: Button remains functional for multiple clicks
  5. Double-click the designated element and verify the response
    - expect: Double-click target element is visible
    - expect: Element response/change occurs after double-click
    - expect: Status or count indicator updates
  6. Right-click on the designated element and verify the response
    - expect: Right-click context menu appears or element responds
    - expect: Right-click action is detected and registered
    - expect: Visual or status change confirms right-click was recognized
