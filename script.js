// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// ==================== UTILITY FUNCTIONS ====================

function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
}

async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || `HTTP ${response.status}`);
        }

        if (response.status === 204) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        showAlert(error.message, 'error');
        throw error;
    }
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }

    // Add active class to corresponding nav link
    event.target.classList.add('active');
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// ==================== DASHBOARD ====================

async function showDashboard() {
    showSection('dashboard-section');
    document.getElementById('page-title').textContent = 'Dashboard';
    
    try {
        const dashboard = await apiCall('/dashboard');
        
        document.getElementById('total-customers').textContent = dashboard.total_customers;
        document.getElementById('total-invoices').textContent = dashboard.total_invoices;
        document.getElementById('total-revenue').textContent = formatCurrency(dashboard.total_revenue);
        document.getElementById('unpaid-invoices').textContent = dashboard.unpaid_invoices;

        // Load recent invoices
        const invoices = await apiCall('/invoices');
        const recentInvoices = invoices.slice(0, 5);
        
        const tbody = document.querySelector('#recent-invoices-table tbody');
        tbody.innerHTML = '';

        if (recentInvoices.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No invoices yet</td></tr>';
            return;
        }

        recentInvoices.forEach(invoice => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${invoice.invoice_number}</td>
                <td>${invoice.customer_name}</td>
                <td>${formatCurrency(invoice.total_amount)}</td>
                <td>${formatDate(invoice.invoice_date)}</td>
                <td><span class="status-badge status-${invoice.status}">${invoice.status}</span></td>
                <td>
                    <button onclick="viewInvoiceDetails(${invoice.id})" class="btn btn-primary" style="padding: 4px 8px; font-size: 12px;">View</button>
                </td>
            `;
        });
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// ==================== CUSTOMERS ====================

async function showCustomers() {
    showSection('customers-section');
    document.getElementById('page-title').textContent = 'Customers';
    document.getElementById('add-customer-form').style.display = 'none';
    
    try {
        const customers = await apiCall('/customers');
        const tbody = document.querySelector('#customers-table tbody');
        tbody.innerHTML = '';

        if (customers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No customers yet</td></tr>';
            return;
        }

        customers.forEach(customer => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone || '-'}</td>
                <td>${customer.city || '-'}</td>
                <td>
                    <button onclick="editCustomer(${customer.id})" class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px; margin-right: 5px;">Edit</button>
                    <button onclick="deleteCustomer(${customer.id})" class="btn btn-danger" style="padding: 4px 8px; font-size: 12px;">Delete</button>
                </td>
            `;
        });
    } catch (error) {
        console.error('Error loading customers:', error);
    }
}

function showAddCustomerForm() {
    document.getElementById('add-customer-form').style.display = 'block';
}

function hideAddCustomerForm() {
    document.getElementById('add-customer-form').style.display = 'none';
    document.getElementById('invoice-form').reset();
}

async function addCustomer(event) {
    event.preventDefault();

    const customer = {
        name: document.getElementById('customer-name').value,
        email: document.getElementById('customer-email').value,
        phone: document.getElementById('customer-phone').value,
        address: document.getElementById('customer-address').value,
        city: document.getElementById('customer-city').value,
        state: document.getElementById('customer-state').value,
        zip_code: document.getElementById('customer-zip').value
    };

    try {
        await apiCall('/customers', 'POST', customer);
        showAlert('Customer added successfully!');
        hideAddCustomerForm();
        showCustomers();
    } catch (error) {
        console.error('Error adding customer:', error);
    }
}

async function editCustomer(customerId) {
    // TODO: Implement edit functionality
    showAlert('Edit functionality coming soon', 'info');
}

async function deleteCustomer(customerId) {
    if (!confirm('Are you sure you want to delete this customer?')) return;

    try {
        await apiCall(`/customers/${customerId}`, 'DELETE');
        showAlert('Customer deleted successfully!');
        showCustomers();
    } catch (error) {
        console.error('Error deleting customer:', error);
    }
}

// ==================== INVOICES ====================

async function showInvoices() {
    showSection('invoices-section');
    document.getElementById('page-title').textContent = 'Invoices';
    
    try {
        const invoices = await apiCall('/invoices');
        const tbody = document.querySelector('#invoices-table tbody');
        tbody.innerHTML = '';

        if (invoices.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No invoices yet</td></tr>';
            return;
        }

        invoices.forEach(invoice => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${invoice.invoice_number}</td>
                <td>${invoice.customer_name}</td>
                <td>${formatCurrency(invoice.total_amount)}</td>
                <td>${formatDate(invoice.invoice_date)}</td>
                <td>${invoice.due_date ? formatDate(invoice.due_date) : '-'}</td>
                <td><span class="status-badge status-${invoice.status}">${invoice.status}</span></td>
                <td>
                    <button onclick="viewInvoiceDetails(${invoice.id})" class="btn btn-primary" style="padding: 4px 8px; font-size: 12px; margin-right: 3px;">View</button>
                    <button onclick="deleteInvoice(${invoice.id})" class="btn btn-danger" style="padding: 4px 8px; font-size: 12px;">Delete</button>
                </td>
            `;
        });
    } catch (error) {
        console.error('Error loading invoices:', error);
    }
}

async function viewInvoiceDetails(invoiceId) {
    try {
        const invoice = await apiCall(`/invoices/${invoiceId}`);
        
        let itemsHtml = '';
        invoice.items.forEach(item => {
            itemsHtml += `
                <tr>
                    <td>${item.description}</td>
                    <td>${item.quantity}</td>
                    <td>${formatCurrency(item.unit_price)}</td>
                    <td>${formatCurrency(item.amount)}</td>
                </tr>
            `;
        });

        const detailsHtml = `
            <div class="card">
                <h3>Invoice ${invoice.invoice_number}</h3>
                <div class="form-row">
                    <div>
                        <strong>Customer:</strong> ${invoice.customer_name}
                    </div>
                    <div>
                        <strong>Invoice Date:</strong> ${formatDate(invoice.invoice_date)}
                    </div>
                    <div>
                        <strong>Due Date:</strong> ${invoice.due_date ? formatDate(invoice.due_date) : 'N/A'}
                    </div>
                    <div>
                        <strong>Status:</strong> <span class="status-badge status-${invoice.status}">${invoice.status}</span>
                    </div>
                </div>

                <table style="margin-top: 20px;">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>

                <div class="totals" style="margin-top: 20px;">
                    <div class="total-row">
                        <span>Subtotal:</span>
                        <span>${formatCurrency(invoice.total_amount / (1 + (invoice.tax_amount / (invoice.total_amount - invoice.tax_amount))) - invoice.discount_amount)}</span>
                    </div>
                    <div class="total-row">
                        <span>Tax:</span>
                        <span>${formatCurrency(invoice.tax_amount)}</span>
                    </div>
                    <div class="total-row">
                        <span>Discount:</span>
                        <span>${formatCurrency(invoice.discount_amount)}</span>
                    </div>
                    <div class="total-row total-final">
                        <span>Total:</span>
                        <span>${formatCurrency(invoice.total_amount)}</span>
                    </div>
                </div>

                ${invoice.notes ? `<p><strong>Notes:</strong> ${invoice.notes}</p>` : ''}

                <div style="margin-top: 20px;">
                    ${invoice.status === 'unpaid' ? `
                        <button onclick="markInvoicePaid(${invoice.id})" class="btn btn-success">Mark as Paid</button>
                    ` : ''}
                    <button onclick="showInvoices()" class="btn btn-secondary">Back</button>
                </div>
            </div>
        `;

        const container = document.querySelector('.main-content');
        container.innerHTML = detailsHtml;
    } catch (error) {
        console.error('Error loading invoice details:', error);
    }
}

async function markInvoicePaid(invoiceId) {
    try {
        await apiCall(`/invoices/${invoiceId}/mark-paid`, 'POST');
        showAlert('Invoice marked as paid!');
        showInvoices();
    } catch (error) {
        console.error('Error marking invoice as paid:', error);
    }
}

async function deleteInvoice(invoiceId) {
    if (!confirm('Are you sure you want to delete this invoice?')) return;

    try {
        await apiCall(`/invoices/${invoiceId}`, 'DELETE');
        showAlert('Invoice deleted successfully!');
        showInvoices();
    } catch (error) {
        console.error('Error deleting invoice:', error);
    }
}

// ==================== CREATE INVOICE ====================

async function showCreateInvoice() {
    showSection('create-invoice-section');
    document.getElementById('page-title').textContent = 'Create Invoice';
    
    try {
        const customers = await apiCall('/customers');
        const select = document.getElementById('invoice-customer');
        select.innerHTML = '<option value="">Select a customer</option>';
        
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option);
        });

        // Clear form
        document.getElementById('invoice-form').reset();
        document.getElementById('invoice-items-container').innerHTML = '';
        addInvoiceItem();
    } catch (error) {
        console.error('Error loading customers:', error);
    }
}

function addInvoiceItem() {
    const container = document.getElementById('invoice-items-container');
    const itemIndex = container.children.length;

    const itemHtml = `
        <div class="invoice-item" id="item-${itemIndex}">
            <div class="form-group">
                <label>Description</label>
                <input type="text" class="item-description" required>
            </div>
            <div class="form-group">
                <label>Qty</label>
                <input type="number" class="item-quantity" value="1" min="1" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Price</label>
                <input type="number" class="item-price" value="0" min="0" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Amount</label>
                <input type="number" class="item-amount" value="0" min="0" step="0.01" readonly style="background-color: #f0f0f0;">
            </div>
            <button type="button" onclick="removeInvoiceItem(${itemIndex})" class="invoice-item-remove">Remove</button>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', itemHtml);

    // Add event listeners for calculation
    const newItem = document.getElementById(`item-${itemIndex}`);
    const quantityInput = newItem.querySelector('.item-quantity');
    const priceInput = newItem.querySelector('.item-price');
    const amountInput = newItem.querySelector('.item-amount');

    quantityInput.addEventListener('input', calculateInvoiceTotal);
    priceInput.addEventListener('input', calculateInvoiceTotal);
}

function removeInvoiceItem(itemIndex) {
    const item = document.getElementById(`item-${itemIndex}`);
    if (item) {
        item.remove();
        calculateInvoiceTotal();
    }
}

function calculateInvoiceTotal() {
    const items = document.querySelectorAll('.invoice-item');
    let subtotal = 0;

    items.forEach(item => {
        const quantity = parseFloat(item.querySelector('.item-quantity').value) || 0;
        const price = parseFloat(item.querySelector('.item-price').value) || 0;
        const amount = quantity * price;

        item.querySelector('.item-amount').value = amount.toFixed(2);
        subtotal += amount;
    });

    const discount = parseFloat(document.getElementById('invoice-discount').value) || 0;
    const taxRate = parseFloat(document.getElementById('invoice-tax-rate').value) || 0;

    const taxableAmount = subtotal - discount;
    const tax = (taxableAmount * taxRate) / 100;
    const total = taxableAmount + tax;

    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('tax-display').textContent = formatCurrency(tax);
    document.getElementById('discount-display').textContent = formatCurrency(discount);
    document.getElementById('total-display').textContent = formatCurrency(total);
}

async function createInvoice(event) {
    event.preventDefault();

    const customerId = document.getElementById('invoice-customer').value;
    if (!customerId) {
        showAlert('Please select a customer', 'error');
        return;
    }

    const items = [];
    document.querySelectorAll('.invoice-item').forEach(item => {
        items.push({
            description: item.querySelector('.item-description').value,
            quantity: parseFloat(item.querySelector('.item-quantity').value),
            unit_price: parseFloat(item.querySelector('.item-price').value)
        });
    });

    if (items.length === 0) {
        showAlert('Please add at least one item', 'error');
        return;
    }

    const invoiceData = {
        customer_id: parseInt(customerId),
        items: items,
        due_date: document.getElementById('invoice-due-date').value || null,
        tax_rate: parseFloat(document.getElementById('invoice-tax-rate').value) || 0,
        discount_amount: parseFloat(document.getElementById('invoice-discount').value) || 0,
        notes: document.getElementById('invoice-notes').value
    };

    try {
        await apiCall('/invoices', 'POST', invoiceData);
        showAlert('Invoice created successfully!');
        showInvoices();
    } catch (error) {
        console.error('Error creating invoice:', error);
    }
}

// Add event listeners for total calculation
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('input', (event) => {
        if (event.target.id === 'invoice-tax-rate' || event.target.id === 'invoice-discount') {
            calculateInvoiceTotal();
        }
    });

    // Load dashboard on page load
    showDashboard();
});
