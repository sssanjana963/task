# PriceWise Product Entry

PriceWise is a web application that allows users to enter product details, dynamically calculates discounts based on product categories, and provides an interface to submit the finalized data. This project is built with Next.js, TypeScript, and Tailwind CSS for the frontend, and includes instructions for setting up a corresponding Python (Flask) backend for data persistence.

## Features

- **Responsive Product Entry Form**: Input product name, price, and category.
- **Dynamic Discount Calculation**: Automatically applies discounts: 10% for Furniture, 15% for Fashion, and 8% for Electronics/Appliances.
- **Live Preview Table**: See products added in real-time with calculated discounts and final prices.
- **Data Validation**: Ensures all fields are correctly filled before adding a product.
- **Backend Submission**: Confirms and sends the product list to a backend service.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend (Example)**: Python, Flask, Flask-SQLAlchemy, PyMySQL

---

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Python 3.x (for the optional backend)
- MySQL Server (for the optional backend)

### Frontend Setup (Next.js)

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd <repo-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:9002`.

---

## Backend Implementation (Optional Python/Flask Example)

The frontend is configured to send data to a backend endpoint. Below are the instructions to set up a simple Python Flask backend that can receive this data and store it in a MySQL database.

### 1. Database Configuration

1.  **Access your MySQL server.**

2.  **Create a database for the project:**
    ```sql
    CREATE DATABASE pricewise_db;
    ```

3.  **Run the table creation script:**
    Use the following SQL script to create the `products` table.

    **`create_table.sql`**
    ```sql
    USE pricewise_db;

    CREATE TABLE products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        discount DECIMAL(5, 2) NOT NULL,
        discounted_amount DECIMAL(10, 2) NOT NULL,
        final_price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    ```

### 2. Python Backend Setup

1.  **Create a new directory for your backend and navigate into it.**

2.  **Set up a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  **Install required Python packages:**
    ```bash
    pip install Flask Flask-SQLAlchemy Flask-Cors PyMySQL
    ```

4.  **Create the Flask application file (`app.py`):**

    **`app.py`**
    ```python
    from flask import Flask, request, jsonify
    from flask_sqlalchemy import SQLAlchemy
    from flask_cors import CORS

    app = Flask(__name__)
    CORS(app) # Enable CORS for all routes

    # --- Database Configuration ---
    # Replace with your MySQL credentials
    DB_USER = 'your_mysql_user'
    DB_PASSWORD = 'your_mysql_password'
    DB_HOST = 'localhost'
    DB_NAME = 'pricewise_db'

    app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db = SQLAlchemy(app)

    # --- Database Model ---
    class Product(db.Model):
        __tablename__ = 'products'
        id = db.Column(db.Integer, primary_key=True)
        name = db.Column(db.String(255), nullable=False)
        price = db.Column(db.Numeric(10, 2), nullable=False)
        category = db.Column(db.String(255), nullable=False)
        discount = db.Column(db.Numeric(5, 2), nullable=False)
        discounted_amount = db.Column(db.Numeric(10, 2), nullable=False)
        final_price = db.Column(db.Numeric(10, 2), nullable=False)

    # --- API Endpoint ---
    @app.route('/api/products', methods=['POST'])
    def add_products():
        try:
            products_data = request.json
            if not isinstance(products_data, list):
                return jsonify({"error": "Request body must be a list of products"}), 400

            for product_data in products_data:
                new_product = Product(
                    name=product_data.get('name'),
                    price=product_data.get('price'),
                    category=product_data.get('category'),
                    discount=product_data.get('discount'),
                    discounted_amount=product_data.get('discountedAmount'),
                    final_price=product_data.get('finalPrice')
                )
                db.session.add(new_product)

            db.session.commit()
            
            return jsonify({"message": "Products submitted successfully!"}), 201

        except Exception as e:
            db.session.rollback()
            return jsonify({"error": str(e)}), 500

    if __name__ == '__main__':
        # To create the table initially, you can open a python shell in your venv,
        # import db and app, then run `with app.app_context(): db.create_all()`
        app.run(debug=True, port=5000)

    ```
    
### 3. Running the Backend

1.  **Make sure your MySQL server is running.**
2.  **Update the database credentials in `app.py`.**
3.  **Run the Flask app:**
    ```bash
    flask run
    ```
    The backend service will be running on `http://localhost:5000`.

### 4. Connecting Frontend to Backend

To make the Next.js app talk to this Python backend, you would uncomment and update the `fetch` call inside `src/app/actions.ts` with your backend URL.
