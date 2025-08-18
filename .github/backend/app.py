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
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'fallback-secret-key-for-development')

# Initialize extensions
db.init_app(app)
CORS(app)

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/api')
app.register_blueprint(products_bp, url_prefix='/api')
app.register_blueprint(orders_bp, url_prefix='/api')
app.register_blueprint(analytics_bp, url_prefix='/api')

# Create tables
with app.app_context():
    db.create_all()

    # Create an admin user if not exists
    existing_admin = Admin.query.filter_by(username='admin').first()
    if not existing_admin:
        admin = Admin(
            username='admin',
            email='admin@gmail.com',  
            password_hash=generate_password_hash('admin123')
        )
        db.session.add(admin)
        db.session.commit()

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

def calculate_delivery_fee(subtotal):
    """Calculate delivery fee based on order subtotal"""
    if subtotal >= 50:
        return 0.0  # Free delivery for orders over $50
    else:
        return 5.99  # Standard delivery fee

def calculate_discount(subtotal):
    """Calculate discount based on order subtotal"""
    if subtotal >= 100:
        return 10.0  # $10 discount for orders over $100
    else:
        return 0.0

# Add pricing rules endpoint
@app.route('/api/orders/pricing-rules', methods=['GET'])
def get_pricing_rules():
    """Get pricing rules for frontend"""
    return jsonify({
        'free_delivery_threshold': 50,
        'discount_threshold': 100,
        'discount_amount': 10,
        'standard_delivery_fee': 5.99
    })

# Add order validation endpoint
@app.route('/api/orders/validate', methods=['POST'])
def validate_order():
    """Validate order items before submission"""
    try:
        data = request.get_json()
        
        if not data or 'order_items' not in data:
            return jsonify({'valid': False, 'errors': ['Missing order items']}), 400
        
        order_items_data = data['order_items']
        errors = []
        
        for item_data in order_items_data:
            if 'product_id' not in item_data or 'quantity' not in item_data:
                errors.append('Missing product_id or quantity in order item')
                continue
            
            product = Product.query.get(item_data['product_id'])
            if not product:
                errors.append(f"Product {item_data['product_id']} not found")
                continue
            
            if not product.is_active:
                errors.append(f"{product.name} is no longer available")
                continue
            
            try:
                quantity = int(item_data['quantity'])
            except (ValueError, TypeError):
                errors.append(f"Invalid quantity for product {product.name}")
                continue
            
            if quantity <= 0:
                errors.append(f"Invalid quantity for {product.name}")
                continue
            
            if product.stock_quantity < quantity:
                errors.append(f"Not enough stock for {product.name}. Available: {product.stock_quantity}")
                continue
            
            if quantity > product.max_per_order:
                errors.append(f"Maximum {product.max_per_order} items allowed for {product.name}")
                continue
        
        if errors:
            return jsonify({'valid': False, 'errors': errors}), 400
        
        return jsonify({'valid': True})
        
    except Exception as e:
        print(f"Order validation error: {str(e)}")
        return jsonify({'valid': False, 'errors': ['Validation failed']}), 500

@app.route('/api/orders', methods=['POST'])
def create_order():
    """Create a new order with server-side calculations"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Validate required fields
        if 'customer' not in data or 'order_items' not in data:
            return jsonify({'error': 'Missing required fields: customer and order_items'}), 400
        
        # Create or get customer
        customer_data = data['customer']
        required_customer_fields = ['email', 'first_name', 'last_name']
        
        for field in required_customer_fields:
            if field not in customer_data or not customer_data[field]:
                return jsonify({'error': f'Missing required customer field: {field}'}), 400
        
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
        
        # Calculate subtotal first
        subtotal = 0
        order_items_data = data['order_items']
        
        if not order_items_data:
            return jsonify({'error': 'Order must contain at least one item'}), 400
        
        # Validate items and calculate subtotal
        for item_data in order_items_data:
            if 'product_id' not in item_data or 'quantity' not in item_data:
                return jsonify({'error': 'Missing product_id or quantity in order item'}), 400
            
            product = Product.query.get(item_data['product_id'])
            if not product:
                return jsonify({'error': f"Product {item_data['product_id']} not found"}), 400
            
            if not product.is_active:
                return jsonify({'error': f"{product.name} is no longer available"}), 400
            
            try:
                quantity = int(item_data['quantity'])
            except (ValueError, TypeError):
                return jsonify({'error': f"Invalid quantity for product {product.name}"}), 400
            
            # Validate quantity
            if quantity <= 0:
                return jsonify({'error': f"Invalid quantity for {product.name}"}), 400
            
            # Check stock
            if product.stock_quantity < quantity:
                return jsonify({'error': f"Not enough stock for {product.name}. Available: {product.stock_quantity}"}), 400
            
            # Check max per order
            if quantity > product.max_per_order:
                return jsonify({'error': f"Maximum {product.max_per_order} items allowed for {product.name}"}), 400
            
            subtotal += product.price * quantity

        # SERVER-SIDE CALCULATIONS - Cannot be manipulated by client
        delivery_fee = calculate_delivery_fee(subtotal)
        discount_amount = calculate_discount(subtotal)
        total_amount = subtotal + delivery_fee - discount_amount
        
        # Create order with calculated values
        order = Order(
            customer_id=customer.id,
            subtotal=subtotal,
            delivery_fee=delivery_fee,
            discount_amount=discount_amount,
            total_amount=total_amount,
            notes=data.get('notes', '')
        )
        
        db.session.add(order)
        db.session.flush()  # To get the order ID
        
        # Create order items and update stock
        for item_data in order_items_data:
            product = Product.query.get(item_data['product_id'])
            quantity = int(item_data['quantity'])
            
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
            
            # Update stock
            product.stock_quantity -= quantity
        
        db.session.commit()
        
        return jsonify(order.to_dict()), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"Order creation error: {str(e)}")
        return jsonify({'error': 'Failed to create order. Please try again.'}), 500

@app.route('/api/orders/calculate', methods=['POST'])
def calculate_order_total():
    """Calculate order totals for frontend preview (before actual order creation)"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        order_items_data = data.get('order_items', [])
        
        if not order_items_data:
            return jsonify({
                'subtotal': 0,
                'delivery_fee': 5.99,
                'discount_amount': 0,
                'total_amount': 5.99,
                'discount_applied': False,
                'free_delivery': False
            })
        
        # Calculate subtotal
        subtotal = 0
        for item_data in order_items_data:
            if 'product_id' not in item_data or 'quantity' not in item_data:
                continue
                
            product = Product.query.get(item_data['product_id'])
            if not product:
                return jsonify({'error': f"Product {item_data['product_id']} not found"}), 400
            
            try:
                quantity = int(item_data['quantity'])
                if quantity > 0:
                    subtotal += product.price * quantity
            except (ValueError, TypeError):
                continue
        
        # Calculate fees and discounts
        delivery_fee = calculate_delivery_fee(subtotal)
        discount_amount = calculate_discount(subtotal)
        total_amount = subtotal + delivery_fee - discount_amount
        
        return jsonify({
            'subtotal': round(subtotal, 2),
            'delivery_fee': round(delivery_fee, 2),
            'discount_amount': round(discount_amount, 2),
            'total_amount': round(total_amount, 2),
            'discount_applied': discount_amount > 0,
            'free_delivery': delivery_fee == 0
        })
        
    except Exception as e:
        print(f"Order calculation error: {str(e)}")
        return jsonify({'error': 'Failed to calculate order total'}), 500

@app.route('/api/orders', methods=['GET'])
def get_orders():
    """Get all orders"""
    try:
        orders = Order.query.order_by(Order.created_at.desc()).all()
        return jsonify([order.to_dict() for order in orders])
    except Exception as e:
        print(f"Get orders error: {str(e)}")
        return jsonify({'error': 'Failed to fetch orders'}), 500

@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get a specific order"""
    try:
        order = Order.query.get_or_404(order_id)
        return jsonify(order.to_dict())
    except Exception as e:
        print(f"Get order error: {str(e)}")
        return jsonify({'error': 'Failed to fetch order'}), 500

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
        order.updated_at = datetime.now()
        
        db.session.commit()
        
        return jsonify(order.to_dict())
        
    except Exception as e:
        db.session.rollback()
        print(f"Cancel order error: {str(e)}")
        return jsonify({'error': 'Failed to cancel order'}), 500

@app.route('/api/orders/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    """Update order status"""
    try:
        order = Order.query.get_or_404(order_id)
        data = request.get_json()
        
        if not data or 'status' not in data:
            return jsonify({'error': 'Status is required'}), 400
        
        new_status = data.get('status')
        valid_statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
        
        if new_status not in valid_statuses:
            return jsonify({'error': 'Invalid status'}), 400
        
        order.status = new_status
        order.updated_at = datetime.now()
        
        db.session.commit()
        
        return jsonify(order.to_dict())
        
    except Exception as e:
        db.session.rollback()
        print(f"Update order status error: {str(e)}")
        return jsonify({'error': 'Failed to update order status'}), 500

@app.route('/api/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    """Get dashboard statistics"""
    try:
        print("Fetching dashboard statistics...")
        stats = {
            'total_products': Product.query.filter_by(is_active=True).count(),
            'total_orders': Order.query.count(),
            'pending_orders': Order.query.filter_by(status='pending').count(),
            'total_revenue': float(db.session.query(db.func.sum(Order.total_amount)).filter(Order.status != 'cancelled').scalar() or 0),
            'low_stock_products': Product.query.filter(Product.stock_quantity < 10, Product.is_active == True).count()
        }
        
        return jsonify(stats)
    except Exception as e:
        print("Error fetching dashboard stats:", str(e))
        return jsonify({'error': 'Failed to fetch dashboard statistics'}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)