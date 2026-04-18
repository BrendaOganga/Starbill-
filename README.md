# STARBILL - Billing System

A complete billing system built with Python (Flask) backend and vanilla HTML/CSS/JavaScript frontend.

## Features

- **Customer Management**: Add, edit, and manage customer information
- **Invoice Creation**: Create detailed invoices with multiple line items
- **Tax & Discount**: Support for calculating taxes and applying discounts
- **Payment Tracking**: Track invoice status (paid/unpaid/overdue)
- **Dashboard**: View key metrics and recent invoices
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
STARBILL/
├── app.py              # Flask backend application
├── index.html          # Main HTML file
├── style.css           # CSS styling
├── script.js           # JavaScript frontend logic
├── requirements.txt    # Python dependencies
├── .env                # Environment configuration
└── README.md           # This file
```

## Installation

### Backend Setup

1. **Install Python** (3.7 or higher)
   - Download from https://www.python.org/downloads/

2. **Navigate to the project directory**
   ```bash
   cd c:\Users\HP\Desktop\STARBILL
   ```

3. **Create a virtual environment** (optional but recommended)
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Frontend Setup

The frontend requires no installation. It's just static HTML, CSS, and JavaScript files.

## Running the Application

### 1. Start the Backend Server

Open a terminal in the project directory and run:

```bash
python app.py
```

You should see output like:
```
* Running on http://127.0.0.1:5000
* Debug mode: on
```

### 2. Open the Frontend

Open your web browser and navigate to:
```
file:///c:/Users/HP/Desktop/STARBILL/index.html
```

Or use a simple HTTP server:
```bash
# Using Python 3
python -m http.server 8000
```

Then open: `http://localhost:8000`

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create new customer
- `GET /api/customers/<id>` - Get customer details
- `PUT /api/customers/<id>` - Update customer
- `DELETE /api/customers/<id>` - Delete customer

### Invoices
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create new invoice
- `GET /api/invoices/<id>` - Get invoice details
- `PUT /api/invoices/<id>` - Update invoice
- `DELETE /api/invoices/<id>` - Delete invoice
- `POST /api/invoices/<id>/mark-paid` - Mark invoice as paid

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics

## Usage Guide

### Adding a Customer
1. Click "Customers" in the sidebar
2. Click "Add Customer" button
3. Fill in customer details
4. Click "Save Customer"

### Creating an Invoice
1. Click "New Invoice" in the sidebar
2. Select a customer from the dropdown
3. Add invoice items (description, quantity, price)
4. Set tax rate and discount if needed
5. Click "Create Invoice"

### Viewing Invoices
1. Click "Invoices" in the sidebar
2. Click "View" button on any invoice to see details
3. Click "Mark as Paid" to update invoice status

### Dashboard
- The dashboard shows:
  - Total number of customers
  - Total number of invoices
  - Total revenue
  - Number of unpaid invoices
  - Recent invoices list

## Database

The application uses SQLite database stored in `billing.db`. The database is created automatically when you run the application for the first time.

To reset the database, delete the `billing.db` file and restart the application.

## Customization

### Database
To use a different database, update `DATABASE_URL` in `.env`:
- PostgreSQL: `postgresql://user:password@localhost/dbname`
- MySQL: `mysql://user:password@localhost/dbname`

### Port
To change the Flask server port, modify the last line in `app.py`:
```python
app.run(debug=True, port=8000)
```

## Dependencies

- **Flask** - Web framework
- **Flask-CORS** - Handle cross-origin requests
- **Flask-SQLAlchemy** - Database ORM
- **python-dotenv** - Environment variables

## Troubleshooting

### Port 5000 already in use
```bash
# Use a different port
python app.py --port 5001
```

Then update `API_BASE_URL` in `script.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

### CORS errors
Make sure the Flask server is running at `http://localhost:5000`

### Database errors
Delete `billing.db` and restart the application

## Future Enhancements

- Invoice PDF generation
- Email invoice functionality
- Multiple currencies support
- Payment reminders
- Advanced reporting
- User authentication
- Multi-user support
- Invoice templates
- Expense tracking
- Inventory management

## License

This project is provided as-is for personal and commercial use.

## Support

For issues or questions, check the browser console (F12) for error messages.

---

**Version**: 1.0.0
**Last Updated**: April 4, 2026
