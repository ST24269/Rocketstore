from flask import Blueprint, request, jsonify, session
from models import db, Product, OrderItem, Customer, Order
from sqlalchemy import func, or_

products_bp = Blueprint('products', __name__)

def check_admin_auth():
    """Check if admin is authenticated"""
    admin_id = session.get('admin_id')
    if admin_id:
        print(f"Admin authenticated: {admin_id}")
        return True
    else:
        print("Admin not authenticated - no admin_id in session")
        return False

@products_bp.route('/products', methods=['GET'])
def get_products():
    """Get all active products"""
    try:
        products = Product.query.filter_by(is_active=True).all()
        products_data = []
        
        for product in products:
            try:
                product_dict = product.to_dict()
                products_data.append(product_dict)
            except Exception as e:
                print(f"Error converting product {product.id} to dict: {str(e)}")
                # Fallback basic product info
                products_data.append({
                    'id': product.id,
                    'name': product.name or 'Unknown Product',
                    'description': product.description or '',
                    'price': float(product.price) if product.price else 0.0,
                    'stock_quantity': product.stock_quantity or 0,
                    'category': product.category or 'accessories',
                    'max_per_order': product.max_per_order or 1,
                    'image_url': product.image_url or '',
                    'is_active': product.is_active
                })
        
        return jsonify(products_data)
    except Exception as e:
        print(f"Get products error: {str(e)}")
        return jsonify({'error': 'Failed to fetch products'}), 500

@products_bp.route('/products/categories', methods=['GET'])
def get_categories():
    """Get all unique product categories"""
    try:
        # Query distinct categories from products
        categories = db.session.query(Product.category).filter(
            Product.is_active == True,
            Product.category.isnot(None)
        ).distinct().all()
        
        # Extract category names from query result tuples
        category_list = [category[0] for category in categories if category[0]]
        
        return jsonify(category_list)
    except Exception as e:
        print(f"Get categories error: {str(e)}")
        return jsonify({'error': 'Failed to fetch categories'}), 500

@products_bp.route('/products/search', methods=['GET'])
def search_products():
    """Search products by name, description, or category"""
    try:
        query = request.args.get('q', '').strip()
        category = request.args.get('category', '').strip()
        
        # Start with base query for active products
        products_query = Product.query.filter_by(is_active=True)
        
        # Add search filter if query provided
        if query:
            search_filter = or_(
                Product.name.ilike(f'%{query}%'),
                Product.description.ilike(f'%{query}%')
            )
            products_query = products_query.filter(search_filter)
        
        # Add category filter if provided
        if category:
            products_query = products_query.filter(Product.category == category)
        
        products = products_query.all()
        
        products_data = []
        for product in products:
            try:
                product_dict = product.to_dict()
                products_data.append(product_dict)
            except Exception as e:
                print(f"Error converting product {product.id} to dict: {str(e)}")
                # Fallback
                products_data.append({
                    'id': product.id,
                    'name': product.name or 'Unknown Product',
                    'description': product.description or '',
                    'price': float(product.price) if product.price else 0.0,
                    'stock_quantity': product.stock_quantity or 0,
                    'category': product.category or 'accessories',
                    'max_per_order': product.max_per_order or 1,
                    'image_url': product.image_url or '',
                    'is_active': product.is_active
                })
        
        return jsonify(products_data)
        
    except Exception as e:
        print(f"Search products error: {str(e)}")
        return jsonify({'error': 'Failed to search products'}), 500

@products_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a specific product"""
    try:
        product = Product.query.get_or_404(product_id)
        if not product.is_active:
            return jsonify({'error': 'Product not found'}), 404
        return jsonify(product.to_dict())
    except Exception as e:
        print(f"Get product error: {str(e)}")
        return jsonify({'error': 'Failed to fetch product'}), 500

@products_bp.route('/products', methods=['POST'])
def create_product():
    """Create a new product (admin only)"""
    try:
        print(f"Session data: {dict(session)}")  # Debug session
        print(f"Admin authenticated: {check_admin_auth()}")  # Debug auth
        
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        print(f"Creating product with data: {data}")  # Debug data
        
        # Validate required fields
        required_fields = ['name', 'price', 'stock_quantity']
        for field in required_fields:
            if field not in data or data[field] is None or data[field] == '':
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Create new product
        product = Product(
            name=data['name'],
            description=data.get('description', ''),
            price=float(data['price']),
            stock_quantity=int(data['stock_quantity']),
            category=data.get('category', 'accessories'),
            max_per_order=int(data.get('max_per_order', 1)),
            image_url=data.get('image_url', ''),
            is_active=data.get('is_active', True)
        )
        
        db.session.add(product)
        db.session.commit()
        
        print(f"Product created successfully: {product.id}")  # Debug success
        
        return jsonify(product.to_dict()), 201
        
    except ValueError as e:
        print(f"ValueError in create_product: {str(e)}")
        return jsonify({'error': 'Invalid numeric values provided'}), 400
    except Exception as e:
        db.session.rollback()
        print(f"Create product error: {str(e)}")
        return jsonify({'error': 'Failed to create product'}), 500

@products_bp.route('/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update a product (admin only)"""
    try:
        print(f"Session data: {dict(session)}")  # Debug session
        
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        print(f"Updating product {product_id} with data: {data}")  # Debug
        
        # Update fields if provided
        if 'name' in data:
            product.name = data['name']
        if 'description' in data:
            product.description = data['description']
        if 'price' in data:
            product.price = float(data['price'])
        if 'stock_quantity' in data:
            product.stock_quantity = int(data['stock_quantity'])
        if 'category' in data:
            product.category = data['category']
        if 'max_per_order' in data:
            product.max_per_order = int(data['max_per_order'])
        if 'image_url' in data:
            product.image_url = data['image_url']
        if 'is_active' in data:
            product.is_active = data['is_active']
        
        db.session.commit()
        print(f"Product {product_id} updated successfully")  # Debug success
        return jsonify(product.to_dict())
        
    except ValueError as e:
        print(f"ValueError in update_product: {str(e)}")
        return jsonify({'error': 'Invalid numeric values provided'}), 400
    except Exception as e:
        db.session.rollback()
        print(f"Update product error: {str(e)}")
        return jsonify({'error': 'Failed to update product'}), 500

@products_bp.route('/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete (deactivate) a product (admin only)"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        product = Product.query.get_or_404(product_id)
        
        # Soft delete by setting is_active to False
        product.is_active = False
        db.session.commit()
        
        return jsonify({'message': 'Product deleted successfully'})
        
    except Exception as e:
        db.session.rollback()
        print(f"Delete product error: {str(e)}")
        return jsonify({'error': 'Failed to delete product'}), 500

@products_bp.route('/products/<int:product_id>/stock', methods=['PUT'])
def update_stock(product_id):
    """Update product stock (admin only)"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        if not data or 'stock_quantity' not in data:
            return jsonify({'error': 'stock_quantity is required'}), 400
        
        product.stock_quantity = int(data['stock_quantity'])
        db.session.commit()
        
        return jsonify(product.to_dict())
        
    except ValueError as e:
        return jsonify({'error': 'Invalid stock quantity'}), 400
    except Exception as e:
        db.session.rollback()
        print(f"Update stock error: {str(e)}")
        return jsonify({'error': 'Failed to update stock'}), 500

# FIXED: Get all products for admin (including inactive)
@products_bp.route('/products/admin', methods=['GET'])
def get_all_products_admin():
    """Get all products for admin (including inactive)"""
    try:
        if not check_admin_auth():
            return jsonify({'error': 'Unauthorized - Please login as admin'}), 401
        
        products = Product.query.all()
        products_data = []
        
        for product in products:
            try:
                product_dict = product.to_dict()
                products_data.append(product_dict)
            except Exception as e:
                print(f"Error converting product {product.id} to dict: {str(e)}")
                # Fallback basic product info
                products_data.append({
                    'id': product.id,
                    'name': product.name or 'Unknown Product',
                    'description': product.description or '',
                    'price': float(product.price) if product.price else 0.0,
                    'stock_quantity': product.stock_quantity or 0,
                    'category': product.category or 'accessories',
                    'max_per_order': product.max_per_order or 1,
                    'image_url': product.image_url or '',
                    'is_active': product.is_active
                })
        
        return jsonify(products_data)
    except Exception as e:
        print(f"Get admin products error: {str(e)}")
        return jsonify({'error': 'Failed to fetch products'}), 500