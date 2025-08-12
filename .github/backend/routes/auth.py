from flask import Blueprint, request, jsonify, session
from werkzeug.security import check_password_hash
from models import Admin

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/admin/login', methods=['POST'])
def admin_login():
    """Admin login endpoint"""
    try:
        data = request.get_json()
        
        if not data or not data.get('username') or not data.get('password'):
            return jsonify({
                'success': False,
                'error': 'Username and password are required'
            }), 400
        
        username = data['username']
        password = data['password']
        
        # Find admin user
        admin = Admin.query.filter_by(username=username).first()
        
        if not admin:
            return jsonify({
                'success': False,
                'error': 'Invalid username or password'
            }), 401
        
        # Check password
        if not check_password_hash(admin.password_hash, password):
            return jsonify({
                'success': False,
                'error': 'Invalid username or password'
            }), 401
        
        # Check if admin is active
        if not admin.is_active:
            return jsonify({
                'success': False,
                'error': 'Admin account is deactivated'
            }), 401
        
        # Store session info
        session['admin_id'] = admin.id
        session['admin_username'] = admin.username
        
        # Successful login
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'admin': {
                'id': admin.id,
                'username': admin.username,
                'email': admin.email
            }
        }), 200
        
    except Exception as e:
        print(f"Login error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Internal server error'
        }), 500

@auth_bp.route('/auth/logout', methods=['POST'])
def admin_logout():
    """Admin logout endpoint"""
    try:
        session.clear()
        return jsonify({
            'success': True,
            'message': 'Logout successful'
        }), 200
    except Exception as e:
        print(f"Logout error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Internal server error'
        }), 500

@auth_bp.route('/auth/check', methods=['GET'])
def check_auth():
    """Check if admin is authenticated"""
    try:
        if 'admin_id' in session:
            admin = Admin.query.get(session['admin_id'])
            if admin and admin.is_active:
                return jsonify({
                    'authenticated': True,
                    'admin': {
                        'id': admin.id,
                        'username': admin.username,
                        'email': admin.email
                    }
                }), 200
        
        return jsonify({'authenticated': False}), 401
    except Exception as e:
        print(f"Auth check error: {str(e)}")
        return jsonify({'authenticated': False}), 500