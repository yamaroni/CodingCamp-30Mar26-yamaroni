# Design Document: Expense & Budget Visualizer

## Overview

The Expense & Budget Visualizer is a single-page web application built with vanilla JavaScript that runs entirely in the browser. The application provides a simple interface for tracking financial transactions, categorizing expenses, and visualizing spending patterns through an interactive pie chart.

The architecture follows a clean separation of concerns with distinct modules for data management, UI rendering, chart visualization, and local storage persistence. The application uses an event-driven model where user interactions trigger state updates, which cascade through the system to update the UI, chart, and persistent storage.

Key design principles:
- Minimal dependencies (only Chart.js for visualization)
- Single-file architecture (one HTML, one CSS, one JS)
- Synchronous state management with immediate persistence
- Declarative UI updates through DOM manipulation

## Architecture

### Component Structure

The application is organized into four primary modules within a single JavaScript file:

```
┌─────────────────────────────────────────────────┐
│              index.html (UI Layer)              │
│  ┌───────────┐  ┌──────────┐  ┌──────────────┐ │
│  │   Form    │  │   List   │  │    Chart     │ │
│  │  Inputs   │  │  Display │  │   Canvas     │ │
│  └─────┬─────┘  └─────┬────┘  └──────┬───────┘ │
└────────┼──────────────┼───────────────┼─────────┘
         │              │               │
         └──────────────┼───────────────┘
                        │
         ┌──────────────▼───────────────┐
         │      js/app.js (Logic)       │
         │                              │
         │  ┌────────────────────────┐  │
         │  │   App Controller       │  │
         │  │  - Event Handlers      │  │
         │  │  - State Coordination  │  │
         │  └───────┬────────────────┘  │
         │          │                   │
         │  ┌───────▼────────┐          │
         │  │  Data Manager  │          │
         │  │  - CRUD ops    │          │
         │  │  - Validation  │          │
         │  └───────┬────────┘          │
         │          │                   │
         │  ┌───────▼────────┐          │
         │  │  UI Renderer   │          │
         │  │  - DOM updates │          │
         │  │  - Display     │          │
         │  └────────────────┘          │
         │          │                   │
         │  ┌───────▼────────┐          │
         │  │ Chart Manager  │          │
         │  │  - Chart.js    │          │
         │  │  - Updates     │          │
         │  └────────────────┘          │
         │          │                   │
         │  ┌───────▼────────┐          │
         │  │ Storage Module │          │
         │  │  - LocalStorage│          │
         │  │  - Persistence │          │
         │  └────────────────┘          │
         └──────────────────────────────┘
```

### Data Flow

1. User interacts with form or delete button
2. Event handler validates input and calls Data Manager
3. Data Manager updates in-memory state
4. Storage Module persists changes to LocalStorage
5. UI Renderer updates transaction list and balance display
6. Chart Manager recalculates and redraws visualization

All operations are synchronous to ensure consistency between UI, chart, and storage.

## Components and Interfaces

### 1. Data Manager Module

Responsible for managing the in-memory transaction array and providing CRUD operations.

```javascript
const DataManager = {
  transactions: [],
  
  // Initialize from storage
  init(storedTransactions) { },
  
  // Add a new transaction
  addTransaction(item, amount, category) { },
  
  // Delete transaction by ID
  deleteTransaction(id) { },
  
  // Get all transactions
  getTransactions() { },
  
  // Calculate total balance
  calculateBalance() { },
  
  // Calculate spending by category
  getCategoryTotals() { }
}
```

### 2. Storage Module

Handles all LocalStorage interactions with error handling.

```javascript
const StorageModule = {
  STORAGE_KEY: 'expense_tracker_transactions',
  
  // Load transactions from LocalStorage
  load() { },
  
  // Save transactions to LocalStorage
  save(transactions) { },
  
  // Check if LocalStorage is available
  isAvailable() { }
}
```

### 3. UI Renderer Module

Manages DOM updates for transaction list and balance display.

```javascript
const UIRenderer = {
  // Render the transaction list
  renderTransactionList(transactions) { },
  
  // Update balance display
  updateBalance(balance) { },
  
  // Show validation error
  showError(message) { },
  
  // Clear error message
  clearError() { },
  
  // Show empty state
  showEmptyState() { }
}
```

### 4. Chart Manager Module

Wraps Chart.js functionality for the pie chart visualization.

```javascript
const ChartManager = {
  chart: null,
  
  // Initialize Chart.js instance
  init(canvasElement) { },
  
  // Update chart with new data
  update(categoryTotals) { },
  
  // Destroy and recreate chart
  reset() { }
}
```

### 5. App Controller

Coordinates all modules and handles user events.

```javascript
const AppController = {
  // Initialize application
  init() { },
  
  // Handle form submission
  handleAddTransaction(event) { },
  
  // Handle delete button click
  handleDeleteTransaction(id) { },
  
  // Refresh all UI components
  refreshUI() { }
}
```

## Data Models

### Transaction Object

```javascript
{
  id: string,          // Unique identifier (timestamp-based)
  item: string,        // Item name/description
  amount: number,      // Transaction amount (can be positive or negative)
  category: string     // One of: 'Food', 'Transport', 'Fun'
}
```

Example:
```javascript
{
  id: '1704067200000',
  item: 'Grocery Shopping',
  amount: -45.50,
  category: 'Food'
}
```

### LocalStorage Schema

Transactions are stored as a JSON array under a single key:

```javascript
// Key: 'expense_tracker_transactions'
// Value: JSON string of transaction array
[
  {
    id: '1704067200000',
    item: 'Grocery Shopping',
    amount: -45.50,
    category: 'Food'
  },
  {
    id: '1704067201000',
    item: 'Bus Ticket',
    amount: -5.00,
    category: 'Transport'
  }
]
```

### Category Totals Object

Used internally for chart rendering:

```javascript
{
  Food: number,      // Total spending in Food category
  Transport: number, // Total spending in Transport category
  Fun: number        // Total spending in Fun category
}
```

## Chart.js Integration

### Library Setup

Chart.js will be loaded via CDN in the HTML file:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Chart Configuration

The pie chart will use the following configuration:

```javascript
{
  type: 'pie',
  data: {
    labels: ['Food', 'Transport', 'Fun'],
    datasets: [{
      data: [foodTotal, transportTotal, funTotal],
      backgroundColor: [
        '#FF6384',  // Food - Pink/Red
        '#36A2EB',  // Transport - Blue
        '#FFCE56'   // Fun - Yellow
      ],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            // Show amount and percentage
          }
        }
      }
    }
  }
}
```

### Update Strategy

- Chart is initialized once on page load
- On each transaction add/delete, the chart's data array is updated
- `chart.update()` is called to animate the transition
- If all categories are zero, display a placeholder message

## Local Storage Implementation

### Storage Strategy

1. All transactions stored in a single array under one key
2. Synchronous save after every add/delete operation
3. Load on application initialization
4. JSON serialization/deserialization for data conversion

### Error Handling

- Check for LocalStorage availability on init
- Wrap all storage operations in try-catch blocks
- Display user-friendly warning if storage is unavailable
- Gracefully degrade to session-only mode if needed

### Storage Availability Check

```javascript
function isLocalStorageAvailable() {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}
```

## Event Handling and State Management

### Event Flow

1. **Form Submission**
   - Prevent default form behavior
   - Validate all fields (non-empty, valid number)
   - Generate unique ID (timestamp)
   - Call DataManager.addTransaction()
   - Persist to storage
   - Refresh UI and chart
   - Clear form inputs

2. **Delete Button Click**
   - Extract transaction ID from button data attribute
   - Call DataManager.deleteTransaction()
   - Persist to storage
   - Refresh UI and chart

3. **Page Load**
   - Check LocalStorage availability
   - Load transactions from storage
   - Initialize DataManager with loaded data
   - Initialize Chart.js
   - Render initial UI state

### State Management Approach

The application uses a simple centralized state model:

- Single source of truth: `DataManager.transactions` array
- All state mutations go through DataManager methods
- No direct manipulation of the transactions array outside DataManager
- UI is always derived from current state
- State changes trigger cascading updates: Storage → UI → Chart

### Validation Rules

1. **Item Name**: Must be non-empty string after trimming
2. **Amount**: Must be a valid number (parsed with parseFloat)
3. **Category**: Must be one of the three predefined options (enforced by select element)

## UI Layout and Structure

### HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Expense & Budget Visualizer</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <div class="container">
    <header>
      <h1>Expense & Budget Visualizer</h1>
      <div class="balance-display">
        <span class="balance-label">Total Balance:</span>
        <span class="balance-amount" id="balance">$0.00</span>
      </div>
    </header>
    
    <main>
      <section class="input-section">
        <h2>Add Transaction</h2>
        <form id="transaction-form">
          <input type="text" id="item-input" placeholder="Item Name" required>
          <input type="number" id="amount-input" placeholder="Amount" step="0.01" required>
          <select id="category-input" required>
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Fun">Fun</option>
          </select>
          <button type="submit">Add Transaction</button>
        </form>
        <div class="error-message" id="error-message"></div>
      </section>
      
      <section class="visualization-section">
        <h2>Spending Distribution</h2>
        <canvas id="spending-chart"></canvas>
      </section>
      
      <section class="list-section">
        <h2>Transaction History</h2>
        <div class="transaction-list" id="transaction-list">
          <!-- Transactions rendered here -->
        </div>
      </section>
    </main>
  </div>
  
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### CSS Organization (css/styles.css)

The stylesheet will be organized into logical sections:

1. **Reset and Base Styles**: Box-sizing, margins, font family
2. **Layout**: Container, flexbox/grid for sections
3. **Header**: Title and balance display styling
4. **Form**: Input fields, select dropdown, button styling
5. **Transaction List**: List items, delete buttons, empty state
6. **Chart Section**: Canvas container, responsive sizing
7. **Utility Classes**: Error messages, hidden states
8. **Responsive Design**: Media queries for mobile devices

### Visual Design Approach

- Clean, modern aesthetic with ample whitespace
- Card-based layout for distinct sections
- Consistent color scheme aligned with chart colors
- Clear visual hierarchy with typography sizing
- Hover states for interactive elements
- Smooth transitions for UI updates


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Valid transaction addition

For any valid transaction (non-empty item name, valid number amount, valid category), submitting the form should add that transaction to the displayed list and increase the list length by one.

**Validates: Requirements 1.3, 2.3**

### Property 2: Invalid input rejection

For any transaction with empty fields or invalid amount values, submitting the form should display a validation error and not add the transaction to the list.

**Validates: Requirements 1.4, 1.5**

### Property 3: Transaction display completeness

For any set of transactions in the data model, the displayed list should contain exactly those transactions, with each showing its item name, amount, and category.

**Validates: Requirements 2.1, 2.2**

### Property 4: Delete button presence

For any transaction in the displayed list, a delete button or control should be present and associated with that transaction.

**Validates: Requirements 3.1**

### Property 5: Transaction deletion

For any transaction in the list, clicking its delete button should remove that transaction from the displayed list and decrease the list length by one.

**Validates: Requirements 3.2, 2.4**

### Property 6: Balance calculation invariant

For any set of transactions, the displayed balance should always equal the sum of all transaction amounts.

**Validates: Requirements 4.2, 4.3, 3.3**

### Property 7: Category distribution accuracy

For any set of transactions, the chart should display category totals that sum to the total balance, with each category's value matching the sum of transactions in that category.

**Validates: Requirements 5.2, 5.3, 3.4**

### Property 8: Storage persistence round-trip

For any set of transactions, saving to LocalStorage then loading from LocalStorage should return an equivalent set of transactions with all data preserved.

**Validates: Requirements 6.3, 6.4, 6.1, 3.5**

## Error Handling

### Input Validation Errors

1. **Empty Fields**: Display message "All fields are required" when any field is empty
2. **Invalid Amount**: Display message "Please enter a valid number" when amount is not a valid number
3. **Clear on Success**: Remove error messages when a valid transaction is submitted

### Storage Errors

1. **Unavailable Storage**: On initialization, check LocalStorage availability
   - If unavailable: Display persistent warning banner "Warning: Local storage is unavailable. Your data will not be saved."
   - Continue operation in memory-only mode
   
2. **Save Failures**: Wrap all `localStorage.setItem()` calls in try-catch
   - Log error to console
   - Display temporary error message to user
   - Continue operation (don't crash the app)

3. **Load Failures**: Wrap `localStorage.getItem()` and `JSON.parse()` in try-catch
   - If corrupted data: Clear storage and start fresh
   - Log error to console
   - Initialize with empty transaction array

### Chart Rendering Errors

1. **Chart.js Load Failure**: Check if Chart.js is loaded before initialization
   - If not loaded: Display message "Chart visualization unavailable"
   - Continue with other functionality

2. **Invalid Data**: Validate category totals before passing to chart
   - Filter out negative values (shouldn't occur but defensive)
   - Handle all-zero case with placeholder message

## Testing Strategy

### Dual Testing Approach

The application will use both unit tests and property-based tests to ensure comprehensive coverage:

- **Unit tests** verify specific examples, edge cases, and error conditions
- **Property tests** verify universal properties across all inputs
- Together they provide comprehensive coverage: unit tests catch concrete bugs, property tests verify general correctness

### Unit Testing

Unit tests will focus on:

1. **Specific Examples**
   - Adding a specific transaction with known values
   - Deleting a specific transaction and verifying state
   - Loading specific test data from storage

2. **Edge Cases**
   - Empty transaction list displays empty state message (Requirement 2.5)
   - Zero balance displayed when no transactions exist (Requirement 4.5)
   - LocalStorage unavailable warning displayed (Requirement 6.5)
   - Empty string inputs trigger validation errors
   - Zero and negative amounts are handled correctly

3. **UI Structure**
   - Form contains required input fields (Requirement 1.1)
   - Category dropdown has Food, Transport, Fun options (Requirement 1.2)
   - Balance display exists at top of interface (Requirement 4.1)
   - Chart canvas element exists (Requirement 5.1)
   - Chart uses distinct colors for categories (Requirement 5.5)

4. **Integration Points**
   - Form submission triggers all cascading updates
   - Delete button click triggers all cascading updates
   - Page load initializes all components correctly

### Property-Based Testing

Property-based testing will use **fast-check** (JavaScript property testing library) to verify universal properties. Each test will run a minimum of 100 iterations with randomly generated inputs.

Property tests will verify:

1. **Property 1: Valid transaction addition** (Requirements 1.3, 2.3)
   - Generate random valid transactions
   - Verify each addition increases list length by one
   - Tag: **Feature: expense-budget-visualizer, Property 1: For any valid transaction, submitting the form should add that transaction to the displayed list**

2. **Property 2: Invalid input rejection** (Requirements 1.4, 1.5)
   - Generate random invalid inputs (empty fields, non-numeric amounts)
   - Verify validation errors appear and no transaction is added
   - Tag: **Feature: expense-budget-visualizer, Property 2: For any transaction with empty fields or invalid amount values, submitting should display error**

3. **Property 3: Transaction display completeness** (Requirements 2.1, 2.2)
   - Generate random transaction sets
   - Verify displayed list matches data model exactly
   - Tag: **Feature: expense-budget-visualizer, Property 3: For any set of transactions, the displayed list should contain exactly those transactions**

4. **Property 4: Delete button presence** (Requirement 3.1)
   - Generate random transaction sets
   - Verify each rendered transaction has a delete button
   - Tag: **Feature: expense-budget-visualizer, Property 4: For any transaction in the displayed list, a delete button should be present**

5. **Property 5: Transaction deletion** (Requirements 3.2, 2.4)
   - Generate random transaction sets
   - Delete random transactions
   - Verify list length decreases correctly
   - Tag: **Feature: expense-budget-visualizer, Property 5: For any transaction, clicking delete should remove it from the list**

6. **Property 6: Balance calculation invariant** (Requirements 4.2, 4.3, 3.3)
   - Generate random transaction sets
   - Verify balance always equals sum of amounts
   - Test after additions and deletions
   - Tag: **Feature: expense-budget-visualizer, Property 6: For any set of transactions, the displayed balance should equal the sum of all amounts**

7. **Property 7: Category distribution accuracy** (Requirements 5.2, 5.3, 3.4)
   - Generate random transaction sets
   - Verify chart category totals match actual distribution
   - Verify totals sum to overall balance
   - Tag: **Feature: expense-budget-visualizer, Property 7: For any set of transactions, chart category totals should match transaction distribution**

8. **Property 8: Storage persistence round-trip** (Requirements 6.3, 6.4, 6.1, 3.5)
   - Generate random transaction sets
   - Save to storage, clear memory, reload
   - Verify loaded data matches original
   - Tag: **Feature: expense-budget-visualizer, Property 8: For any set of transactions, save then load should preserve all data**

### Test Configuration

- Property tests: Minimum 100 iterations per test
- Use fast-check library for random data generation
- Mock LocalStorage for isolated testing
- Mock Chart.js for unit tests (test data flow, not library)
- Use JSDOM or similar for DOM testing in Node environment

### Testing Tools

- **Test Runner**: Jest or Vitest
- **Property Testing**: fast-check
- **DOM Testing**: @testing-library/dom or JSDOM
- **Mocking**: Jest mocks for LocalStorage and Chart.js

