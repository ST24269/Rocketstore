from flask import Blueprint, request, jsonify
from models import db, Product
from datetime import datetime

products_bp = Blueprint('products', __name__)

@products_bp.route('/products', methods=['GET'])
def get_products():
    """Get all active products"""
    try:
        products = Product.query.filter_by(is_active=True).all()
        return jsonify([product.to_dict() for product in products])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a specific product"""
    try:
        product = Product.query.get_or_404(product_id)
        return jsonify(product.to_dict())
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products', methods=['POST'])
def create_product():
    """Create a new product (Admin only)"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('name'):
            return jsonify({'error': 'Product name is required'}), 400
        
        if not data.get('price'):
            return jsonify({'error': 'Product price is required'}), 400
        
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
    except ValueError as e:
        return jsonify({'error': 'Invalid price or quantity format'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update an existing product (Admin only)"""
    try:
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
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
        if 'image_url' in data:
            product.image_url = data['image_url']
        if 'max_per_order' in data:
            product.max_per_order = int(data['max_per_order'])
        if 'is_active' in data:
            product.is_active = bool(data['is_active'])
        
        product.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify(product.to_dict())
    except ValueError as e:
        return jsonify({'error': 'Invalid price or quantity format'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete a product (Admin only) - Soft delete by setting is_active to False"""
    try:
        product = Product.query.get_or_404(product_id)
        
        # Soft delete - just set is_active to False
        product.is_active = False
        product.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({'message': 'Product deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>/restore', methods=['PUT'])
def restore_product(product_id):
    """Restore a deleted product (Admin only)"""
    try:
        product = Product.query.get_or_404(product_id)
        product.is_active = True
        product.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify(product.to_dict())
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/search', methods=['GET'])
def search_products():
    """Search products by name and/or category"""
    try:
        query = request.args.get('q', '').lower()
        category = request.args.get('category', '')

        products_query = Product.query.filter_by(is_active=True)

        if query:
            products_query = products_query.filter(Product.name.ilike(f'%{query}%'))

        if category:
            products_query = products_query.filter_by(category=category)

        products = products_query.all()
        return jsonify([product.to_dict() for product in products])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/admin/products', methods=['GET'])
def get_all_products_admin():
    """Get all products including inactive ones (Admin only)"""
    try:
        products = Product.query.all()
        return jsonify([product.to_dict() for product in products])
    except Exception as e:
        return jsonify({'error': str(e)}), 500