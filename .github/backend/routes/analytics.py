from flask import Blueprint, request, jsonify, session
from models import db, Order, Product, OrderItem, Customer
from sqlalchemy import func, desc, extract
from datetime import datetime, timedelta

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/api/analytics/sales', methods=['GET'])
def get_sales_analytics():
    """Get sales analytics data"""
    try:
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        # Get date range from query params
        days = int(request.args.get('days', 30))
        start_date = datetime.now() - timedelta(days=days)
        
        # Total sales
        total_sales = db.session.query(func.sum(Order.total_amount)).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).scalar() or 0
        
        # Orders count
        orders_count = Order.query.filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).count()
        
        # Top selling products
        top_products = db.session.query(
            Product.name,
            func.sum(OrderItem.quantity).label('total_sold'),
            func.sum(OrderItem.total_price).label('total_revenue')
        ).join(OrderItem).join(Order).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).group_by(Product.id).order_by(desc('total_sold')).limit(5).all()
        
        # Sales by day
        daily_sales = db.session.query(
            func.date(Order.created_at).label('date'),
            func.sum(Order.total_amount).label('sales'),
            func.count(Order.id).label('orders')
        ).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).group_by(func.date(Order.created_at)).all()
        
        return jsonify({
            'total_sales': float(total_sales),
            'orders_count': orders_count,
            'average_order_value': float(total_sales / orders_count) if orders_count > 0 else 0,
            'top_products': [
                {
                    'name': product[0],
                    'quantity_sold': int(product[1]),
                    'revenue': float(product[2])
                } for product in top_products
            ],
            'daily_sales': [
                {
                    'date': sale[0].isoformat(),
                    'sales': float(sale[1]),
                    'orders': int(sale[2])
                } for sale in daily_sales
            ]
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@analytics_bp.route('/api/analytics/inventory', methods=['GET'])
def get_inventory_analytics():
    """Get inventory analytics"""
    try:
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        # Low stock products
        low_stock_threshold = int(request.args.get('threshold', 10))
        low_stock_products = Product.query.filter(
            Product.stock_quantity <= low_stock_threshold,
            Product.is_active == True
        ).all()
        
        # Out of stock products
        out_of_stock = Product.query.filter(
            Product.stock_quantity <= 0,
            Product.is_active == True
        ).count()
        
        # Total inventory value
        inventory_value = db.session.query(
            func.sum(Product.price * Product.stock_quantity)
        ).filter(Product.is_active == True).scalar() or 0
        
        return jsonify({
            'low_stock_products': [product.to_dict() for product in low_stock_products],
            'out_of_stock_count': out_of_stock,
            'total_inventory_value': float(inventory_value),
            'low_stock_count': len(low_stock_products)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
