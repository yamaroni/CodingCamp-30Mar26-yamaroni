# Implementation Plan: Expense & Budget Visualizer

## Overview

This plan implements a client-side expense tracking application with vanilla JavaScript, Chart.js visualization, and LocalStorage persistence. The implementation follows a modular architecture with clear separation between data management, UI rendering, chart visualization, and storage operations.

## Tasks

- [x] 1. Set up project structure and HTML foundation
  - Create directory structure (css/, js/)
  - Create index.html with semantic structure and form elements
  - Include Chart.js CDN link
  - Add meta tags for responsive design
  - _Requirements: 1.1, 1.2, 4.1, 5.1, TC-1, TC-3_

- [x] 2. Implement CSS styling
  - Create css/styles.css with reset and base styles
  - Style container layout and header with balance display
  - Style transaction form with inputs, select, and button
  - Style transaction list with delete buttons
  - Style chart section with canvas container
  - Add error message and empty state styling
  - Include responsive design for mobile devices
  - _Requirements: NFR-1, NFR-3, TC-1, TC-3_

- [ ] 3. Implement Storage Module
  - [x] 3.1 Create StorageModule with load and save methods
    - Implement isAvailable() to check LocalStorage support
    - Implement load() to retrieve and parse transactions from LocalStorage
    - Implement save() to serialize and store transactions
    - Add try-catch error handling for all storage operations
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, TC-2_
  
  - [ ]* 3.2 Write property test for storage persistence
    - **Property 8: Storage persistence round-trip**
    - **Validates: Requirements 6.3, 6.4, 6.1, 3.5**
  
  - [ ]* 3.3 Write unit tests for Storage Module
    - Test LocalStorage availability check
    - Test save with valid data
    - Test load with corrupted data
    - Test error handling when storage unavailable
    - _Requirements: 6.5_

- [ ] 4. Implement Data Manager Module
  - [x] 4.1 Create DataManager with transaction array and CRUD methods
    - Implement init() to initialize transactions array
    - Implement addTransaction() to add new transaction with unique ID
    - Implement deleteTransaction() to remove transaction by ID
    - Implement getTransactions() to return all transactions
    - Implement calculateBalance() to sum all amounts
    - Implement getCategoryTotals() to aggregate spending by category
    - _Requirements: 1.3, 2.3, 3.2, 4.2_
  
  - [ ]* 4.2 Write property test for balance calculation
    - **Property 6: Balance calculation invariant**
    - **Validates: Requirements 4.2, 4.3, 3.3**
  
  - [ ]* 4.3 Write property test for category distribution
    - **Property 7: Category distribution accuracy**
    - **Validates: Requirements 5.2, 5.3, 3.4**
  
  - [ ]* 4.4 Write unit tests for Data Manager
    - Test addTransaction with valid inputs
    - Test deleteTransaction with existing ID
    - Test calculateBalance with multiple transactions
    - Test getCategoryTotals with mixed categories
    - Test zero balance with empty transactions
    - _Requirements: 4.5_

- [ ] 5. Checkpoint - Ensure core data layer tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Implement UI Renderer Module
  - [x] 6.1 Create UIRenderer with DOM manipulation methods
    - Implement renderTransactionList() to display all transactions with delete buttons
    - Implement updateBalance() to display formatted balance
    - Implement showError() to display validation messages
    - Implement clearError() to hide error messages
    - Implement showEmptyState() to display message when no transactions exist
    - _Requirements: 2.1, 2.2, 2.5, 3.1, 4.1, 4.5_
  
  - [ ]* 6.2 Write property test for transaction display completeness
    - **Property 3: Transaction display completeness**
    - **Validates: Requirements 2.1, 2.2**
  
  - [ ]* 6.3 Write property test for delete button presence
    - **Property 4: Delete button presence**
    - **Validates: Requirement 3.1**
  
  - [ ]* 6.4 Write unit tests for UI Renderer
    - Test renderTransactionList with multiple transactions
    - Test updateBalance with positive and negative values
    - Test showEmptyState when no transactions exist
    - Test error message display and clearing
    - _Requirements: 2.5, 4.5_

- [ ] 7. Implement Chart Manager Module
  - [x] 7.1 Create ChartManager with Chart.js integration
    - Implement init() to create Chart.js pie chart instance
    - Implement update() to refresh chart with new category data
    - Configure chart with distinct colors for Food, Transport, Fun
    - Add tooltip configuration to show amounts and percentages
    - Handle empty/zero data case with placeholder
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  
  - [ ]* 7.2 Write unit tests for Chart Manager
    - Test chart initialization
    - Test chart update with category data
    - Test chart with all-zero values
    - Mock Chart.js to test data flow
    - _Requirements: 5.1, 5.5_

- [ ] 8. Implement App Controller and event handling
  - [x] 8.1 Create AppController with initialization and event handlers
    - Implement init() to load data, initialize modules, and attach event listeners
    - Implement handleAddTransaction() with form validation
    - Implement handleDeleteTransaction() with ID extraction
    - Implement refreshUI() to coordinate updates across all modules
    - Add form reset after successful submission
    - _Requirements: 1.3, 1.4, 1.5, 3.2, 3.3, 3.4, 3.5_
  
  - [ ]* 8.2 Write property test for valid transaction addition
    - **Property 1: Valid transaction addition**
    - **Validates: Requirements 1.3, 2.3**
  
  - [ ]* 8.3 Write property test for invalid input rejection
    - **Property 2: Invalid input rejection**
    - **Validates: Requirements 1.4, 1.5**
  
  - [ ]* 8.4 Write property test for transaction deletion
    - **Property 5: Transaction deletion**
    - **Validates: Requirements 3.2, 2.4**
  
  - [ ]* 8.5 Write unit tests for App Controller
    - Test form submission with valid data
    - Test form submission with invalid data
    - Test delete button click handling
    - Test initialization sequence
    - _Requirements: 1.3, 1.4, 1.5, 3.2_

- [ ] 9. Checkpoint - Ensure all integration tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Set up testing infrastructure
  - [ ] 10.1 Configure test environment
    - Install Jest or Vitest as test runner
    - Install fast-check for property-based testing
    - Install @testing-library/dom or JSDOM for DOM testing
    - Create test configuration file
    - Add test scripts to package.json
    - _Requirements: All (testing infrastructure)_
  
  - [ ] 10.2 Create test utilities and mocks
    - Create LocalStorage mock for testing
    - Create Chart.js mock for testing
    - Create helper functions for generating test transactions
    - _Requirements: All (testing utilities)_

- [ ] 11. Final integration and polish
  - [ ] 11.1 Wire all modules together in app.js
    - Ensure proper initialization order
    - Verify all event listeners are attached
    - Test complete user flow: add → display → delete → persist
    - _Requirements: All_
  
  - [ ] 11.2 Add error handling and edge case coverage
    - Verify LocalStorage warning displays when unavailable
    - Verify Chart.js fallback when library fails to load
    - Test with various data scenarios (empty, single, many transactions)
    - _Requirements: 6.5, NFR-2_
  
  - [ ]* 11.3 Run full property-based test suite
    - Execute all 8 property tests with 100+ iterations each
    - Verify all properties hold across random inputs
    - _Requirements: All_

- [ ] 12. Final checkpoint - Complete testing and validation
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples, edge cases, and UI structure
- Testing infrastructure (task 10) should be set up early if following TDD approach
- All code should be written in vanilla JavaScript as specified in TC-1
- Maintain single-file architecture: one HTML, one CSS (in css/), one JS (in js/)
