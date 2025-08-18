from flask import Blueprint, request, jsonify, session
from models import db, Product, Order, OrderItem, Customer
from datetime import datetime, timedelta
from sqlalchemy import func, desc

analytics_bp = Blueprint('analytics', __name__)

def check_admin_auth():
    """Check if admin is authenticated"""
    admin_id = session.get('admin_id')
    if admin_id:
        print(f"Admin authenticated: {admin_id}")
        return True
    else:
        print("Admin not authenticated - no admin_id in session")
        return False

@analytics_bp.route('/analytics/sales', methods=['GET'])
def get_sales_analytics():
    """Get sales analytics data"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        days = int(request.args.get('days', 30))
        start_date = datetime.utcnow() - timedelta(days=days)
        
        # Total sales in the period
        total_sales_query = db.session.query(func.sum(Order.total_amount)).filter(
            Order.created_at >= start_date,
            Order.status != 'cancelled'
        ).scalar()
        total_sales = float(total_sales_query or 0)
        
        # Number of orders in the period
        orders_count = Order.query.filter(
            Order.created_at >= start_date,
            Order.status != 'cancelled'
        ).count()
        
        # Average order value
        average_order_value = total_sales / orders_count if orders_count > 0 else 0
        
        # Daily sales data for chart
        daily_sales = []
        for i in range(days):
            day_start = start_date + timedelta(days=i)
            day_end = day_start + timedelta(days=1)
            
            day_sales = db.session.query(func.sum(Order.total_amount)).filter(
                Order.created_at >= day_start,
                Order.created_at < day_end,
                Order.status != 'cancelled'
            ).scalar()
            
            daily_sales.append({
                'date': day_start.strftime('%Y-%m-%d'),
                'sales': float(day_sales or 0)
            })
        
        # Top selling products
        top_products = db.session.query(
            Product.name,
            func.sum(OrderItem.quantity).label('quantity_sold'),
            func.sum(OrderItem.total_price).label('revenue')
        ).join(OrderItem).join(Order).filter(
            Order.created_at >= start_date,
            Order.status != 'cancelled'
        ).group_by(Product.id, Product.name).order_by(
            func.sum(OrderItem.quantity).desc()
        ).limit(10).all()
        
        top_products_data = [
            {
                'name': product.name,
                'quantity_sold': int(product.quantity_sold),
                'revenue': float(product.revenue)
            }
            for product in top_products
        ]
        
        return jsonify({
            'total_sales': total_sales,
            'orders_count': orders_count,
            'average_order_value': average_order_value,
            'daily_sales': daily_sales,
            'top_products': top_products_data
        })
        
    except Exception as e:
        print(f"Sales analytics error: {str(e)}")
        return jsonify({'error': 'Failed to fetch sales analytics'}), 500

@analytics_bp.route('/analytics/inventory', methods=['GET'])
def get_inventory_analytics():
    """Get inventory analytics data"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        # Total inventory value
        total_inventory_value = db.session.query(
            func.sum(Product.price * Product.stock_quantity)
        ).filter(Product.is_active == True).scalar()
        
        # Low stock products (less than 10 items)
        low_stock_products = Product.query.filter(
            Product.stock_quantity < 10,
            Product.is_active == True
        ).all()
        
        # Out of stock products
        out_of_stock_count = Product.query.filter(
            Product.stock_quantity == 0,
            Product.is_active == True
        ).count()
        
        # Category breakdown
        category_breakdown = db.session.query(
            Product.category,
            func.count(Product.id).label('product_count'),
            func.sum(Product.stock_quantity).label('total_stock'),
            func.sum(Product.price * Product.stock_quantity).label('category_value')
        ).filter(Product.is_active == True).group_by(Product.category).all()
        
        category_data = [
            {
                'category': cat.category or 'accessories',
                'product_count': int(cat.product_count),
                'total_stock': int(cat.total_stock or 0),
                'category_value': float(cat.category_value or 0)
            }
            for cat in category_breakdown
        ]
        
        return jsonify({
            'total_inventory_value': float(total_inventory_value or 0),
            'low_stock_products': [product.to_dict() for product in low_stock_products],
            'out_of_stock_count': out_of_stock_count,
            'category_breakdown': category_data
        })
        
    except Exception as e:
        print(f"Inventory analytics error: {str(e)}")
        return jsonify({'error': 'Failed to fetch inventory analytics'}), 500

@analytics_bp.route('/analytics/customers', methods=['GET'])
def get_customer_analytics():
    """Get customer analytics data"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        days = int(request.args.get('days', 30))
        start_date = datetime.utcnow() - timedelta(days=days)
        
        # Total customers
        total_customers = Customer.query.count()
        
        # New customers in period
        new_customers = Customer.query.filter(
            Customer.created_at >= start_date
        ).count()
        
        # Top customers by order value
        top_customers = db.session.query(
            Customer.first_name,
            Customer.last_name,
            Customer.email,
            func.count(Order.id).label('order_count'),
            func.sum(Order.total_amount).label('total_spent')
        ).join(Order).filter(
            Order.status != 'cancelled'
        ).group_by(Customer.id).order_by(
            func.sum(Order.total_amount).desc()
        ).limit(10).all()
        
        top_customers_data = [
            {
                'name': f"{customer.first_name} {customer.last_name}",
                'email': customer.email,
                'order_count': int(customer.order_count),
                'total_spent': float(customer.total_spent)
            }
            for customer in top_customers
        ]
        
        return jsonify({
            'total_customers': total_customers,
            'new_customers': new_customers,
            'top_customers': top_customers_data
        })
        
    except Exception as e:
        print(f"Customer analytics error: {str(e)}")
        return jsonify({'error': 'Failed to fetch customer analytics'}), 500