import React from 'react';
import { Shield, Eye, Lock, Users } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = "August 2025";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
        <p className="text-lg text-gray-600">
          Last updated: {lastUpdated}
        </p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
        <div className="flex items-center mb-3">
          <Shield className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-blue-800">Your Privacy Matters</h2>
        </div>
        <p className="text-blue-700">
          At Rocket Business Ltd, we are committed to protecting your privacy and handling your 
          personal information with care and transparency. This policy explains how we collect, 
          use, and protect your information.
        </p>
      </div>

      <div className="space-y-8">
        {/* Information We Collect */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Eye className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Name and contact information (email, phone, address)</li>
                <li>Billing and shipping addresses</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Account credentials and preferences</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Order Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Products purchased and order history</li>
                <li>Delivery preferences and special instructions</li>
                <li>Customer service communications</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Technical Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>IP address and browser information</li>
                <li>Website usage patterns and preferences</li>
                <li>Device information and operating system</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How We Use Information */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Users className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Order Processing</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Process and fulfill your orders</li>
                <li>Arrange shipping and delivery</li>
                <li>Send order confirmations and updates</li>
                <li>Handle returns and refunds</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Customer Service</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Respond to inquiries and support requests</li>
                <li>Provide product information and guidance</li>
                <li>Resolve issues and complaints</li>
                <li>Improve our products and services</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Legal Compliance</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Comply with New Zealand privacy laws</li>
                <li>Meet regulatory requirements</li>
                <li>Prevent fraud and ensure security</li>
                <li>Maintain business records</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Marketing (Optional)</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Send promotional emails (with consent)</li>
                <li>Notify about new products and offers</li>
                <li>Personalize shopping experience</li>
                <li>Conduct market research</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Data Protection */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Lock className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">How We Protect Your Information</h2>
          </div>
          
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Security Measures</h3>
              <ul className="list-disc list-inside text-green-700 space-y-1">
                <li>SSL encryption for all data transmission</li>
                <li>Secure payment processing through trusted providers</li>
                <li>Regular security audits and updates</li>
                <li>Limited access to personal information</li>
                <li>Staff training on privacy and security</li>
              </ul>
            </div>
            
            <div className="bg-amber-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-amber-800 mb-2">Data Retention</h3>
              <p className="text-amber-700">
                We retain your personal information only as long as necessary to fulfill the 
                purposes outlined in this policy, comply with legal obligations, or resolve disputes. 
                Order information is typically retained for 7 years for tax and accounting purposes.
              </p>
            </div>
          </div>
        </section>

        {/* Your Rights */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Privacy Rights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Access & Correction</h3>
              <p className="text-gray-700 text-sm">
                You have the right to access, update, or correct your personal information 
                held by us at any time.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Opt-Out</h3>
              <p className="text-gray-700 text-sm">
                You can unsubscribe from marketing communications at any time using 
                the unsubscribe link in emails or by contacting us directly.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Data Portability</h3>
              <p className="text-gray-700 text-sm">
                You can request a copy of your personal information in a commonly 
                used, machine-readable format.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Deletion</h3>
              <p className="text-gray-700 text-sm">
                You can request deletion of your personal information, subject to 
                legal and business requirements.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us About Privacy</h2>
          <p className="text-gray-700 mb-4">
            If you have questions about this Privacy Policy or how we handle your personal 
            information, please contact us:
          </p>
          <div className="space-y-2 text-gray-700">
            <p><strong>Email:</strong> privacy@rocketbusiness.co.nz</p>
            <p><strong>Phone:</strong> +64 9 123 4567</p>
            <p><strong>Mail:</strong> Privacy Officer, Rocket Business Ltd, Auckland, New Zealand</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;