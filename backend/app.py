from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# --- Database Configuration ---
DB_USER = 'root'
DB_PASSWORD = 'Sanjana962010'   # @ → %40
DB_HOST = 'localhost'
DB_NAME = 'pricewise_db'

app.config['SQLALCHEMY_DATABASE_URI'] = (
    f'mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}'
)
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
            return jsonify({"error": "Request body must be a list"}), 400

        for product_data in products_data:
            product = Product(
                name=product_data['name'],
                price=product_data['price'],
                category=product_data['category'],
                discount=product_data['discount'],
                discounted_amount=product_data['discountedAmount'],
                final_price=product_data['finalPrice']
            )
            db.session.add(product)

        db.session.commit()
        return jsonify({"message": "Products submitted successfully"}), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
