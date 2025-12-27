# PriceWise Product Entry

PriceWise is a web application that allows users to enter product details, dynamically calculates discounts based on product categories, and provides an interface to submit the finalized data. This project is built with Next.js, TypeScript, and Tailwind CSS for the frontend, and includes instructions for setting up a corresponding Python (Flask) backend for data persistence.

## Features

- *Responsive Product Entry Form*: Input product name, price, and category.
- *Dynamic Discount Calculation*: Automatically applies discounts: 10% for Furniture, 15% for Fashion, and 8% for Electronics/Appliances.
- *Live Preview Table*: See products added in real-time with calculated discounts and final prices.
- *Data Validation*: Ensures all fields are correctly filled before adding a product.
- *Backend Submission*: Confirms and sends the product list to a backend service.

## Tech Stack

- *Frontend*: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- *Backend (Example)*: Python, Flask, Flask-SQLAlchemy, PyMySQL

---

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Python 3.x (for the optional backend)
- MySQL Server (for the optional backend)

### Frontend Setup (Next.js)

1.  *Clone the repository:*
    bash
    git clone <your-repo-url>
    cd <repo-directory>
    

2.  *Install dependencies:*
    bash
    npm install
    

3.  *Run the development server:*
    bash
    npm run dev
    

    The application will be available at http://localhost:9002.

---

## Backend Implementation (Optional Python/Flask Example)

The frontend is configured to send data to a backend endpoint. Below are the instructions to set up a simple Python Flask backend that can receive this data and store it in a MySQL database.

### 1. Database Configuration

2.  *Create a database for the project:*
    sql
    CREATE DATABASE pricewise_db;
    

3.  *Run the table creation script:*
    Use the following SQL script to create the products table.

    **create_table.sql**
    sql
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
    

3.  *Run the Flask app:*
    bash
    flask run
    
    The backend service will be running on http://localhost:5000.
