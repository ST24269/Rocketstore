from flask import Blueprint, request, jsonify, session
from models import db, Order, Product, OrderItem, Customer
from sqlalchemy import func, desc, extract
from datetime import datetime, timedelta

analytics_bp = Blueprint('analytics', __name__)

def check_admin_auth():
    """Check if admin is authenticated"""
    return 'admin_id' in session

@analytics_bp.route('/analytics/sales', methods=['GET'])
def get_sales_analytics():
    """Get sales analytics data"""
    try:
        # Optional: Remove this check if you want sales data to be accessible without auth
        # if not check_admin_auth():
        #     return jsonify({'error': 'Unauthorized'}), 401
            
        # Get date range from query params with validation
        try:
            days = int(request.args.get('days', 30))
            if days <= 0:
                days = 30
        except (ValueError, TypeError):
            days = 30
            
        start_date = datetime.now() - timedelta(days=days)
        
        # Total sales with proper null handling
        total_sales_result = db.session.query(func.sum(Order.total_amount)).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).scalar()
        total_sales = float(total_sales_result) if total_sales_result else 0.0
        
        # Orders count
        orders_count = Order.query.filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).count()
        
        # Top selling products with proper joins and error handling
        top_products_query = db.session.query(
            Product.name,
            func.sum(OrderItem.quantity).label('total_sold'),
            func.sum(OrderItem.total_price).label('total_revenue')
        ).select_from(Product).join(OrderItem).join(Order).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).group_by(Product.id, Product.name).order_by(desc('total_sold')).limit(5)
        
        top_products = top_products_query.all()
        
        # Sales by day - Generate data for all days in range
        # Use strftime for better database compatibility
        daily_sales_query = db.session.query(
            func.strftime('%Y-%m-%d', Order.created_at).label('date'),
            func.sum(Order.total_amount).label('sales'),
            func.count(Order.id).label('orders')
        ).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).group_by(func.strftime('%Y-%m-%d', Order.created_at)).all()
        
        print(f"Daily sales query returned {len(daily_sales_query)} results")
        
        # Create a dictionary of existing sales data
        sales_dict = {}
        for sale in daily_sales_query:
            if sale[0]:  # Ensure date is not None
                try:
                    # Convert string date back to date object for comparison
                    date_obj = datetime.strptime(sale[0], '%Y-%m-%d').date()
                    sales_dict[date_obj] = sale
                    print(f"Added sales data for {date_obj}: {sale[1]} sales, {sale[2]} orders")
                except ValueError as e:
                    print(f"Error parsing date {sale[0]}: {e}")
                    continue
        
        # Generate complete daily sales data including days with no sales
        daily_sales = []
        current_date = start_date.date()
        end_date = datetime.now().date()
        
        while current_date <= end_date:
            if current_date in sales_dict:
                sale = sales_dict[current_date]
                daily_sales.append({
                    'date': current_date.isoformat(),
                    'sales': float(sale[1]) if sale[1] else 0.0,
                    'orders': int(sale[2]) if sale[2] else 0
                })
            else:
                daily_sales.append({
                    'date': current_date.isoformat(),
                    'sales': 0.0,
                    'orders': 0
                })
            current_date += timedelta(days=1)
        
        print(f"Generated {len(daily_sales)} daily sales entries")
        
        # Calculate average order value safely
        average_order_value = float(total_sales / orders_count) if orders_count > 0 else 0.0
        
        return jsonify({
            'total_sales': total_sales,
            'orders_count': orders_count,
            'average_order_value': round(average_order_value, 2),
            'top_products': [
                {
                    'name': product[0],
                    'quantity_sold': int(product[1]) if product[1] else 0,
                    'revenue': float(product[2]) if product[2] else 0.0
                } for product in top_products
            ],
            'daily_sales': daily_sales
        })
        
    except Exception as e:
        print(f"Sales analytics error: {str(e)}")
        return jsonify({'error': 'Failed to fetch sales analytics'}), 500

@analytics_bp.route('/analytics/inventory', methods=['GET'])
def get_inventory_analytics():
    """Get inventory analytics"""
    try:
        # Optional: Remove this check if you want inventory data to be accessible without auth
        # if not check_admin_auth():
        #     return jsonify({'error': 'Unauthorized'}), 401
            
        # Get threshold with validation
        try:
            low_stock_threshold = int(request.args.get('threshold', 10))
            if low_stock_threshold < 0:
                low_stock_threshold = 10
        except (ValueError, TypeError):
            low_stock_threshold = 10
            
        # Low stock products
        low_stock_products = Product.query.filter(
            Product.stock_quantity <= low_stock_threshold,
            Product.is_active == True
        ).all()
        
        # Out of stock products
        out_of_stock = Product.query.filter(
            Product.stock_quantity <= 0,
            Product.is_active == True
        ).count()
        
        # Total inventory value with null handling
        inventory_value_result = db.session.query(
            func.sum(Product.price * Product.stock_quantity)
        ).filter(Product.is_active == True).scalar()
        inventory_value = float(inventory_value_result) if inventory_value_result else 0.0
        
        # Safely convert products to dict
        low_stock_products_data = []
        for product in low_stock_products:
            try:
                product_dict = product.to_dict()
                low_stock_products_data.append(product_dict)
            except Exception as e:
                print(f"Error converting product {product.id} to dict: {str(e)}")
                # Fallback basic product info
                low_stock_products_data.append({
                    'id': product.id,
                    'name': product.name,
                    'stock_quantity': product.stock_quantity,
                    'price': float(product.price)
                })
        
        return jsonify({
            'low_stock_products': low_stock_products_data,
            'out_of_stock_count': out_of_stock,
            'total_inventory_value': round(inventory_value, 2),
            'low_stock_count': len(low_stock_products)
        })
        
    except Exception as e:
        print(f"Inventory analytics error: {str(e)}")
        return jsonify({'error': 'Failed to fetch inventory analytics'}), 500

@analytics_bp.route('/analytics/recent-orders', methods=['GET'])
def get_recent_orders():
    """Get recent orders for dashboard"""
    try:
        # if not check_admin_auth():
        #     return jsonify({'error': 'Unauthorized'}), 401
            
        # Get limit with validation
        try:
            limit = int(request.args.get('limit', 10))
            if limit <= 0 or limit > 100:  # Set reasonable bounds
                limit = 10
        except (ValueError, TypeError):
            limit = 10
        
        recent_orders = Order.query.order_by(Order.created_at.desc()).limit(limit).all()
        
        # Safely convert orders to dict
        orders_data = []
        for order in recent_orders:
            try:
                order_dict = order.to_dict()
                orders_data.append(order_dict)
            except Exception as e:
                print(f"Error converting order {order.id} to dict: {str(e)}")
                # Fallback basic order info
                orders_data.append({
                    'id': order.id,
                    'total_amount': float(order.total_amount),
                    'status': order.status,
                    'created_at': order.created_at.isoformat() if order.created_at else None
                })
        
        return jsonify(orders_data)
        
    except Exception as e:
        print(f"Recent orders error: {str(e)}")
        return jsonify({'error': 'Failed to fetch recent orders'}), 500

@analytics_bp.route('/analytics/summary', methods=['GET'])
def get_analytics_summary():
    """Get a summary of key analytics metrics"""
    try:
        # Get date range
        try:
            days = int(request.args.get('days', 30))
            if days <= 0:
                days = 30
        except (ValueError, TypeError):
            days = 30
            
        start_date = datetime.now() - timedelta(days=days)
        
        # Key metrics
        total_revenue = db.session.query(func.sum(Order.total_amount)).filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).scalar() or 0
        
        total_orders = Order.query.filter(
            Order.status != 'cancelled',
            Order.created_at >= start_date
        ).count()
        
        active_products = Product.query.filter_by(is_active=True).count()
        low_stock_count = Product.query.filter(
            Product.stock_quantity < 10,
            Product.is_active == True
        ).count()
        
        return jsonify({
            'period_days': days,
            'total_revenue': float(total_revenue),
            'total_orders': total_orders,
            'active_products': active_products,
            'low_stock_count': low_stock_count,
            'average_order_value': float(total_revenue / total_orders) if total_orders > 0 else 0.0
        })
        
    except Exception as e:
        print(f"Analytics summary error: {str(e)}")
        return jsonify({'error': 'Failed to fetch analytics summary'}), 500