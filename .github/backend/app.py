from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Product, Customer, Order, OrderItem, Admin
from dotenv import load_dotenv
import os
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from routes.auth import auth_bp
from routes.products import products_bp  
from routes.orders import orders_bp
from routes.analytics import analytics_bp
# Create Flask app
app = Flask(__name__)

# Configuration
load_dotenv()
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///rocket_business.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

# Initialize extensions
db.init_app(app)
CORS(app)  # This allows React frontend to communicate with Flask backend

# Create tables
with app.app_context():
    db.create_all()
    
    # Add some sample products if database is empty
    if Product.query.count() == 0:
        sample_products = [
            Product(
                name="Mini Rocket Kit",
                description="Perfect starter rocket for beginners",
                price=29.99,
                stock_quantity=50,
                category="small_rocket",
                max_per_order=5
            ),
            Product(
                name="Advanced Rocket System",
                description="High-performance rocket for experienced users",
                price=149.99,
                stock_quantity=20,
                category="large_rocket",
                max_per_order=2
            ),
            Product(
                name="Rocket Fuel Pack",
                description="Safe, reliable fuel for all rocket types",
                price=19.99,
                stock_quantity=100,
                category="accessories",
                max_per_order=10
            )
        ]
        
        for product in sample_products:
            db.session.add(product)
        
        db.session.commit()

# API Routes

@app.route('/api/products', methods=['GET'])
def get_products():
    """Get all active products"""
    try:
        products = Product.query.filter_by(is_active=True).all()
        return jsonify([product.to_dict() for product in products])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a specific product"""
    try:
        product = Product.query.get_or_404(product_id)
        return jsonify(product.to_dict())
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products', methods=['POST'])
def create_product():
    """Create a new product (Admin only)"""
    try:
        data = request.get_json()
        
        product = Product(
            name=data['name'],
            description=data.get('description', ''),
            price=float(data['price']),
            stock_quantity=int(data.get('stock_quantity', 0)),
            category=data.get('category', ''),
            image_url=data.get('image_url', ''),
            max_per_order=int(data.get('max_per_order', 10))
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify(product.to_dict()), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders', methods=['POST'])
def create_order():
    """Create a new order"""
    try:
        data = request.get_json()
        
        # Create or get customer
        customer_data = data['customer']
        customer = Customer.query.filter_by(email=customer_data['email']).first()
        
        if not customer:
            customer = Customer(
                email=customer_data['email'],
                first_name=customer_data['first_name'],
                last_name=customer_data['last_name'],
                phone=customer_data.get('phone', ''),
                address=customer_data.get('address', '')
            )
            db.session.add(customer)
            db.session.flush()  # To get the customer ID
        
        # Calculate totals
        subtotal = 0
        order_items_data = data['order_items']
        
        # Create order
        order = Order(
            customer_id=customer.id,
            subtotal=0,  # Will calculate below
            delivery_fee=float(data.get('delivery_fee', 0)),
            discount_amount=float(data.get('discount_amount', 0)),
            total_amount=0,  # Will calculate below
            notes=data.get('notes', '')
        )
        
        db.session.add(order)
        db.session.flush()  # To get the order ID
        
        # Create order items and validate stock
        for item_data in order_items_data:
            product = Product.query.get(item_data['product_id'])
            if not product:
                return jsonify({'error': f"Product {item_data['product_id']} not found"}), 400
            
            quantity = int(item_data['quantity'])
            
            # Check stock
            if product.stock_quantity < quantity:
                return jsonify({'error': f"Not enough stock for {product.name}. Available: {product.stock_quantity}"}), 400
            
            # Check max per order
            if quantity > product.max_per_order:
                return jsonify({'error': f"Maximum {product.max_per_order} items allowed for {product.name}"}), 400
            
            # Create order item
            total_price = product.price * quantity
            order_item = OrderItem(
                order_id=order.id,
                product_id=product.id,
                quantity=quantity,
                unit_price=product.price,
                total_price=total_price
            )
            
            db.session.add(order_item)
            subtotal += total_price
            
            # Update stock
            product.stock_quantity -= quantity
        
        # Update order totals
        order.subtotal = subtotal
        order.total_amount = subtotal + order.delivery_fee - order.discount_amount
        
        db.session.commit()
        
        return jsonify(order.to_dict()), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders', methods=['GET'])
def get_orders():
    """Get all orders"""
    try:
        orders = Order.query.order_by(Order.created_at.desc()).all()
        return jsonify([order.to_dict() for order in orders])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get a specific order"""
    try:
        order = Order.query.get_or_404(order_id)
        return jsonify(order.to_dict())
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders/<int:order_id>/cancel', methods=['PUT'])
def cancel_order(order_id):
    """Cancel an order and restore stock"""
    try:
        order = Order.query.get_or_404(order_id)
        
        if order.status == 'cancelled':
            return jsonify({'error': 'Order is already cancelled'}), 400
        
        # Restore stock for each item
        for item in order.order_items:
            product = Product.query.get(item.product_id)
            if product:
                product.stock_quantity += item.quantity
        
        order.status = 'cancelled'
        order.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify(order.to_dict())
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@app.route('/api/orders/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    """Update order status"""
    try:
        order = Order.query.get_or_404(order_id)
        data = request.get_json()
        
        new_status = data.get('status')
        valid_statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
        
        if new_status not in valid_statuses:
            return jsonify({'error': 'Invalid status'}), 400
        
        order.status = new_status
        order.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify(order.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    """Get dashboard statistics"""
    try:
        stats = {
            'total_products': Product.query.filter_by(is_active=True).count(),
            'total_orders': Order.query.count(),
            'pending_orders': Order.query.filter_by(status='pending').count(),
            'total_revenue': db.session.query(db.func.sum(Order.total_amount)).filter(Order.status != 'cancelled').scalar() or 0,
            'low_stock_products': Product.query.filter(Product.stock_quantity < 10, Product.is_active == True).count()
        }
        
        return jsonify(stats)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)