# **App Name**: PriceWise Product Entry

## Core Features:

- Product Entry Form: A responsive form to input product details: Name, Price, Category (Furniture, Fashion, Electronics and Home Appliances).
- Dynamic Discount Calculation: Calculates discount amount and final price based on the product category (Furniture: 10%, Fashion: 15%, Electronics and Home Appliances: 8%).
- Preview Table: Displays entered product details (Name, Price, Category, Discount %, Discounted Amount, Final Price) in a dynamic table below the form.
- Data Validation: Validates that all required fields are filled before adding the product to the preview table.
- Data Submission to Backend: Sends all entries from the preview table to a Python (Flask) backend service.
- Database Insertion: The Python backend inserts the data into a MySQL product table and returns a success message.

## Style Guidelines:

- Primary color: A calm, professional blue (#468B97) to inspire trust and accuracy.
- Background color: Very light blue (#E0EAFC) to provide a clean and unobtrusive backdrop.
- Accent color: A contrasting, saturated orange (#E86A33) for emphasis on calls to action such as the 'Confirm & Submit' button.
- Font: 'Inter', a grotesque-style sans-serif with a modern, machined, objective, neutral look; suitable for headlines or body text
- Use Bootstrap 5 grid system to create a responsive layout, ensuring the form and table are well-organized on different screen sizes.
- Subtle animations when adding rows to the preview table to provide visual feedback to the user.