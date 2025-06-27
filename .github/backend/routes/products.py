from flask import Blueprint, request, jsonify, session
from models import db, Product, Admin
from sqlalchemy import or_

products_bp = Blueprint('products', __name__)

@products_bp.route('/api/products/search', methods=['GET'])
def search_products():
    """Search products by name or category"""
    try:
        search_term = request.args.get('q', '')
        category = request.args.get('category', '')
        
        query = Product.query.filter_by(is_active=True)
        
        if search_term:
            query = query.filter(
                or_(
                    Product.name.contains(search_term),
                    Product.description.contains(search_term)
                )
            )
        
        if category:
            query = query.filter_by(category=category)
        
        products = query.all()
        return jsonify([product.to_dict() for product in products])
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/api/products/categories', methods=['GET'])
def get_categories():
    """Get all product categories"""
    try:
        categories = db.session.query(Product.category).filter_by(is_active=True).distinct().all()
        category_list = [cat[0] for cat in categories if cat[0]]
        return jsonify(category_list)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/api/products/<int:product_id>/stock', methods=['PUT'])
def update_stock(product_id):
    """Update product stock (Admin only)"""
    try:
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        new_stock = int(data.get('stock_quantity'))
        if new_stock < 0:
            return jsonify({'error': 'Stock cannot be negative'}), 400
            
        product.stock_quantity = new_stock
        db.session.commit()
        
        return jsonify(product.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/api/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update product details (Admin only)"""
    try:
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        product.name = data.get('name', product.name)
        product.description = data.get('description', product.description)
        product.price = float(data.get('price', product.price))
        product.category = data.get('category', product.category)
        product.max_per_order = int(data.get('max_per_order', product.max_per_order))
        product.image_url = data.get('image_url', product.image_url)
        
        db.session.commit()
        return jsonify(product.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/api/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Soft delete product (Admin only)"""
    try:
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        product = Product.query.get_or_404(product_id)
        product.is_active = False
        db.session.commit()
        
        return jsonify({'message': 'Product deleted successfully'})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
