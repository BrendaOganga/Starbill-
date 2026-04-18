# QUICK START GUIDE

## Step 1: Install Dependencies (First Time Only)

Open Command Prompt and run:
```bash
cd c:\Users\HP\Desktop\STARBILL
pip install -r requirements.txt
```

## Step 2: Start the Backend Server

In Command Prompt, run:
```bash
cd c:\Users\HP\Desktop\STARBILL
python app.py
```

You should see:
```
WARNING in app.run()
* Running on http://127.0.0.1:5000
```

**Keep this terminal open!**

## Step 3: Open the Frontend

Open a web browser and go to:
```
file:///c:/Users/HP/Desktop/STARBILL/index.html
```

Or start a simple web server:
```bash
cd c:\Users\HP\Desktop\STARBILL
python -m http.server 8000
```
Then go to: `http://localhost:8000`

## Step 4: Start Using!

1. **Dashboard** - View all statistics and recent invoices
2. **Customers** - Add and manage customers
3. **Invoices** - View all invoices
4. **New Invoice** - Create new invoices

## Common Issues

### Backend won't start
- Make sure you're in the correct directory
- Check if port 5000 is not being used
- Check Python is installed: `python --version`

### Frontend doesn't load
- Make sure backend is running first
- Check the browser console for errors (F12)
- Try opening with a web server instead of file:// protocol

### Database errors
- Delete `billing.db` file and restart the app

---

**Need help?** Check README.md for detailed documentation.
