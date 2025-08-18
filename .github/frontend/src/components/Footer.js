import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Copyright, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Rocket Business</h3>
            <p className="text-gray-300 text-sm mb-4">
              Your trusted partner for premium rocket kits and accessories. 
              Delivering quality products with exceptional service since 2024.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Shield className="w-4 h-4" />
              <span>Quality Guaranteed</span>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+64 9 123 4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@rocketbusiness.co.nz</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Auckland, New Zealand</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link 
                  to="/products"
                  className="hover:text-white transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/OrderForm"
                  className="hover:text-white transition-colors"
                >
                  Orders
                </Link>
              </li>
              <li>
                <Link 
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/support"
                  className="hover:text-white transition-colors"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link 
                  to="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  to="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal & Compliance</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link 
                  to="/safety"
                  className="hover:text-white transition-colors"
                >
                  Safety Guidelines
                </Link>
              </li>
              <li>
                <Link 
                  to="/shipping"
                  className="hover:text-white transition-colors"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/returns"
                  className="hover:text-white transition-colors"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link 
                  to="/warranty"
                  className="hover:text-white transition-colors"
                >
                  Warranty
                </Link>
              </li>
              <li>
                <Link 
                  to="/ip-policy"
                  className="hover:text-white transition-colors"
                >
                  IP Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Copyright and Intellectual Property Section */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Copyright className="w-5 h-5" />
              <span className="text-sm">
                © {currentYear} Rocket Business Ltd. All rights reserved.
              </span>
            </div>
            <div className="text-sm text-gray-300">
              <span>GST: 123-456-789 | </span>
              <span>NZCN: 1234567</span>
            </div>
          </div>

          {/* Intellectual Property Notice */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <h4 className="text-sm font-semibold mb-2 flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Intellectual Property Notice
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              All content, designs, logos, trademarks, product names, rocket designs, technical specifications, 
              software, and proprietary technologies displayed on this website are the exclusive intellectual 
              property of Rocket Business Ltd or its licensors. This includes but is not limited to copyrighted 
              materials, registered and unregistered trademarks, trade secrets, patents, and proprietary rocket 
              technology. Unauthorized reproduction, distribution, display, or commercial use of any materials 
              from this website is strictly prohibited without prior written consent from Rocket Business Ltd.
            </p>
          </div>

          {/* Additional Legal Disclaimers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-400">
            <div className="bg-gray-800 p-3 rounded">
              <h5 className="font-medium mb-1">Product Safety</h5>
              <p>
                All rocket products are intended for educational and recreational use only. 
                Users must comply with local regulations and safety guidelines.
              </p>
            </div>
            <div className="bg-gray-800 p-3 rounded">
              <h5 className="font-medium mb-1">Liability Disclaimer</h5>
              <p>
                Rocket Business Ltd is not liable for damages resulting from improper use, 
                modification, or mishandling of products.
              </p>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="text-center pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-400">
              This website and its contents are protected by copyright law. 
              Rocket Business Ltd reserves all rights not expressly granted herein.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;