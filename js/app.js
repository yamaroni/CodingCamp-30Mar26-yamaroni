// Storage Module - Handles LocalStorage interactions
const StorageModule = {
  STORAGE_KEY: 'expense_tracker_transactions',
  
  // Check if LocalStorage is available
  isAvailable() {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  },
  
  // Load transactions from LocalStorage
  load() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data === null) {
        return [];
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Error loading transactions from LocalStorage:', e);
      return [];
    }
  },
  
  // Save transactions to LocalStorage
  save(transactions) {
    try {
      const data = JSON.stringify(transactions);
      localStorage.setItem(this.STORAGE_KEY, data);
      return true;
    } catch (e) {
      console.error('Error saving transactions to LocalStorage:', e);
      return false;
    }
  }
};

// Data Manager Module - Manages in-memory transaction array and CRUD operations
const DataManager = {
  transactions: [],
  
  // Initialize transactions array from storage
  init(storedTransactions) {
    this.transactions = Array.isArray(storedTransactions) ? storedTransactions : [];
  },
  
  // Add a new transaction with unique ID
  addTransaction(item, amount, category) {
    const transaction = {
      id: Date.now().toString(),
      item: item.trim(),
      amount: parseFloat(amount),
      category: category
    };
    this.transactions.push(transaction);
    return transaction;
  },
  
  // Delete transaction by ID
  deleteTransaction(id) {
    const index = this.transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      this.transactions.splice(index, 1);
      return true;
    }
    return false;
  },
  
  // Get all transactions
  getTransactions() {
    return this.transactions;
  },
  
  // Calculate total balance (sum of all amounts)
  calculateBalance() {
    return this.transactions.reduce((sum, transaction) => {
      return sum + transaction.amount;
    }, 0);
  },
  
  // Calculate spending by category
  getCategoryTotals() {
    const totals = {
      Food: 0,
      Transport: 0,
      Fun: 0
    };
    
    this.transactions.forEach(transaction => {
      if (totals.hasOwnProperty(transaction.category)) {
        totals[transaction.category] += transaction.amount;
      }
    });
    
    return totals;
  }
};

// UI Renderer Module - Manages DOM updates for transaction list and balance display
const UIRenderer = {
  // Render the transaction list with delete buttons
  renderTransactionList(transactions) {
    const listContainer = document.getElementById('transaction-list');
    
    if (!listContainer) {
      console.error('Transaction list container not found');
      return;
    }
    
    // Clear existing content
    listContainer.innerHTML = '';
    
    // Show empty state if no transactions
    if (transactions.length === 0) {
      this.showEmptyState();
      return;
    }
    
    // Create list items for each transaction
    transactions.forEach(transaction => {
      const listItem = document.createElement('div');
      listItem.className = 'transaction-item';
      listItem.setAttribute('data-id', transaction.id);
      
      const itemInfo = document.createElement('div');
      itemInfo.className = 'transaction-info';
      
      const itemName = document.createElement('span');
      itemName.className = 'transaction-name';
      itemName.textContent = transaction.item;
      
      const itemCategory = document.createElement('span');
      itemCategory.className = 'transaction-category';
      itemCategory.textContent = transaction.category;
      
      const itemAmount = document.createElement('span');
      itemAmount.className = 'transaction-amount';
      itemAmount.textContent = `$${transaction.amount.toFixed(2)}`;
      
      itemInfo.appendChild(itemName);
      itemInfo.appendChild(itemCategory);
      itemInfo.appendChild(itemAmount);
      
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.textContent = 'Delete';
      deleteBtn.setAttribute('data-id', transaction.id);
      
      listItem.appendChild(itemInfo);
      listItem.appendChild(deleteBtn);
      
      listContainer.appendChild(listItem);
    });
  },
  
  // Update balance display with formatted amount
  updateBalance(balance) {
    const balanceElement = document.getElementById('balance');
    
    if (!balanceElement) {
      console.error('Balance element not found');
      return;
    }
    
    balanceElement.textContent = `$${balance.toFixed(2)}`;
  },
  
  // Show validation error message
  showError(message) {
    const errorElement = document.getElementById('error-message');
    
    if (!errorElement) {
      console.error('Error message element not found');
      return;
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  },
  
  // Clear error message
  clearError() {
    const errorElement = document.getElementById('error-message');
    
    if (!errorElement) {
      return;
    }
    
    errorElement.textContent = '';
    errorElement.style.display = 'none';
  },
  
  // Show empty state message when no transactions exist
  showEmptyState() {
    const listContainer = document.getElementById('transaction-list');
    
    if (!listContainer) {
      return;
    }
    
    const emptyMessage = document.createElement('div');
    emptyMessage.className = 'empty-state';
    emptyMessage.textContent = 'No transactions yet. Add your first transaction above!';
    
    listContainer.appendChild(emptyMessage);
  }
};
// Chart Manager Module - Wraps Chart.js functionality for pie chart visualization
const ChartManager = {
  chart: null,
  
  // Initialize Chart.js pie chart instance
  init(canvasElement) {
    if (!canvasElement) {
      console.error('Canvas element not found');
      return false;
    }
    
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
      console.error('Chart.js library not loaded');
      return false;
    }
    
    const ctx = canvasElement.getContext('2d');
    
    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Food', 'Transport', 'Fun'],
        datasets: [{
          data: [0, 0, 0],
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
                const label = context.label || '';
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((sum, val) => sum + val, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return `${label}: ${value.toFixed(2)} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
    
    return true;
  },
  
  // Update chart with new category data
  update(categoryTotals) {
    if (!this.chart) {
      console.error('Chart not initialized');
      return;
    }
    
    // Extract values in the correct order: Food, Transport, Fun
    const data = [
      categoryTotals.Food || 0,
      categoryTotals.Transport || 0,
      categoryTotals.Fun || 0
    ];
    
    // Check if all values are zero
    const allZero = data.every(val => val === 0);
    
    if (allZero) {
      // Set minimal data to show placeholder
      this.chart.data.datasets[0].data = [0, 0, 0];
    } else {
      // Update with actual data
      this.chart.data.datasets[0].data = data;
    }
    
    // Trigger chart update with animation
    this.chart.update();
  },
  
  // Destroy and recreate chart (if needed for reset)
  reset() {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }
};

// App Controller - Coordinates all modules and handles user events
const AppController = {
  // Initialize application
  init() {
    // Check LocalStorage availability
    if (!StorageModule.isAvailable()) {
      console.warn('LocalStorage is unavailable. Data will not be persisted.');
      UIRenderer.showError('Warning: Local storage is unavailable. Your data will not be saved.');
    }
    
    // Load transactions from storage
    const storedTransactions = StorageModule.load();
    
    // Initialize Data Manager with loaded data
    DataManager.init(storedTransactions);
    
    // Initialize Chart.js
    const canvasElement = document.getElementById('spending-chart');
    ChartManager.init(canvasElement);
    
    // Attach event listeners
    const form = document.getElementById('transaction-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleAddTransaction(e));
    }
    
    // Delegate delete button clicks using event delegation
    const listContainer = document.getElementById('transaction-list');
    if (listContainer) {
      listContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
          const id = e.target.getAttribute('data-id');
          this.handleDeleteTransaction(id);
        }
      });
    }
    
    // Initial UI render
    this.refreshUI();
  },
  
  // Handle form submission with validation
  handleAddTransaction(event) {
    event.preventDefault();
    
    // Clear any existing errors
    UIRenderer.clearError();
    
    // Get form values
    const itemInput = document.getElementById('item-input');
    const amountInput = document.getElementById('amount-input');
    const categoryInput = document.getElementById('category-input');
    
    if (!itemInput || !amountInput || !categoryInput) {
      UIRenderer.showError('Form elements not found');
      return;
    }
    
    const item = itemInput.value.trim();
    const amount = amountInput.value.trim();
    const category = categoryInput.value;
    
    // Validate all fields are filled
    if (!item || !amount || !category) {
      UIRenderer.showError('All fields are required');
      return;
    }
    
    // Validate amount is a valid number
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) {
      UIRenderer.showError('Please enter a valid number');
      return;
    }
    
    // Add transaction to data manager
    DataManager.addTransaction(item, parsedAmount, category);
    
    // Persist to storage
    StorageModule.save(DataManager.getTransactions());
    
    // Refresh UI and chart
    this.refreshUI();
    
    // Reset form
    itemInput.value = '';
    amountInput.value = '';
    categoryInput.value = '';
  },
  
  // Handle delete button click with ID extraction
  handleDeleteTransaction(id) {
    if (!id) {
      console.error('No transaction ID provided');
      return;
    }
    
    // Delete transaction from data manager
    const deleted = DataManager.deleteTransaction(id);
    
    if (!deleted) {
      console.error('Transaction not found:', id);
      return;
    }
    
    // Persist to storage
    StorageModule.save(DataManager.getTransactions());
    
    // Refresh UI and chart
    this.refreshUI();
  },
  
  // Refresh all UI components
  refreshUI() {
    const transactions = DataManager.getTransactions();
    const balance = DataManager.calculateBalance();
    const categoryTotals = DataManager.getCategoryTotals();
    
    // Update transaction list
    UIRenderer.renderTransactionList(transactions);
    
    // Update balance display
    UIRenderer.updateBalance(balance);
    
    // Update chart
    ChartManager.update(categoryTotals);
  }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AppController.init());
} else {
  AppController.init();
}
