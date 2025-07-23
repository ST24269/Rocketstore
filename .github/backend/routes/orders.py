from flask import Blueprint, request, jsonify
from models import db, Product, OrderItem, Customer, Order
from datetime import datetime, timedelta
from sqlalchemy import func, desc, or_

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/orders/search', methods=['GET'])
def search_orders():
    """Search orders by various criteria"""
    try:
        search_term = request.args.get('q', '')
        status = request.args.get('status', '')
        date_from = request.args.get('date_from', '')
        date_to = request.args.get('date_to', '')
        
        query = Order.query
        
        if search_term:
            query = query.join(Customer).filter(
                or_(
                    Order.order_number.contains(search_term),
                    Customer.email.contains(search_term),
                    Customer.first_name.contains(search_term),
                    Customer.last_name.contains(search_term)
                )
            )
        
        if status:
            query = query.filter_by(status=status)
            
        if date_from:
            date_from_obj = datetime.fromisoformat(date_from)
            query = query.filter(Order.created_at >= date_from_obj)
            
        if date_to:
            date_to_obj = datetime.fromisoformat(date_to)
            query = query.filter(Order.created_at <= date_to_obj)
        
        orders = query.order_by(desc(Order.created_at)).all()
        return jsonify([order.to_dict() for order in orders])
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/customer/<email>', methods=['GET'])
def get_customer_orders(email):
    """Get orders for a specific customer"""
    try:
        customer = Customer.query.filter_by(email=email).first()
        if not customer:
            return jsonify([])
            
        orders = Order.query.filter_by(customer_id=customer.id).order_by(desc(Order.created_at)).all()
        return jsonify([order.to_dict() for order in orders])
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/validate', methods=['POST'])
def validate_order():
    """Validate order before creation with discount and delivery fee calculation"""
    try:
        data = request.get_json()
        order_items = data.get('order_items', [])
        
        validation_errors = []
        subtotal = 0
        
        for item in order_items:
            product = Product.query.get(item.get('product_id'))
            if not product:
                validation_errors.append(f"Product {item.get('product_id')} not found")
                continue
                
            if not product.is_active:
                validation_errors.append(f"{product.name} is no longer available")
                continue
                
            quantity = int(item.get('quantity', 0))
            
            if quantity <= 0:
                validation_errors.append(f"Invalid quantity for {product.name}")
                continue
                
            if product.stock_quantity < quantity:
                validation_errors.append(f"Not enough stock for {product.name}. Available: {product.stock_quantity}")
                continue
                
            if quantity > product.max_per_order:
                validation_errors.append(f"Maximum {product.max_per_order} items allowed for {product.name}")
                continue
            
            subtotal += product.price * quantity
        
        if validation_errors:
            return jsonify({'valid': False, 'errors': validation_errors}), 200
        
        # Calculate delivery fee and discount
        delivery_fee = 0.0 if subtotal >= 50 else 5.99
        discount_amount = 10.0 if subtotal >= 100 else 0.0
        total_amount = subtotal + delivery_fee - discount_amount
        
        return jsonify({
            'valid': True, 
            'message': 'Order is valid',
            'pricing': {
                'subtotal': subtotal,
                'delivery_fee': delivery_fee,
                'discount_amount': discount_amount,
                'total_amount': total_amount,
                'discount_applied': discount_amount > 0,
                'free_delivery': delivery_fee == 0
            }
        })
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/<int:order_id>/receipt', methods=['GET'])
def get_order_receipt(order_id):
    """Get formatted receipt for an order"""
    try:
        order = Order.query.get_or_404(order_id)
        
        receipt = {
            'order_number': order.order_number,
            'customer': order.customer.to_dict(),
            'items': [],
            'subtotal': order.subtotal,
            'delivery_fee': order.delivery_fee,
            'discount_amount': order.discount_amount,
            'total': order.total_amount,
            'status': order.status,
            'created_at': order.created_at.isoformat(),
            'notes': order.notes
        }
        
        for item in order.order_items:
            receipt['items'].append({
                'product_name': item.product.name,
                'quantity': item.quantity,
                'unit_price': item.unit_price,
                'total_price': item.total_price
            })
        
        return jsonify(receipt)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/pricing-rules', methods=['GET'])
def get_pricing_rules():
    """Get current pricing rules for frontend display"""
    try:
        rules = {
            'free_delivery_threshold': 50,
            'discount_threshold': 100,
            'discount_amount': 10,
            'standard_delivery_fee': 5.99
        }
        return jsonify(rules)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500