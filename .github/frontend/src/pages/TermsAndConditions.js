import React from 'react';
import { FileText, AlertTriangle, Shield, Gavel } from 'lucide-react';

const TermsAndConditions = () => {
  const lastUpdated = "January 2025";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
        <p className="text-lg text-gray-600">
          Last updated: {lastUpdated}
        </p>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-8">
        <div className="flex items-center mb-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 mr-2" />
          <h2 className="text-xl font-semibold text-amber-800">Important Notice</h2>
        </div>
        <p className="text-amber-700">
          By using our website and purchasing our products, you agree to these terms and conditions. 
          Please read them carefully before making any purchases.
        </p>
      </div>

      <div className="space-y-8">
        {/* General Terms */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <FileText className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">General Terms</h2>
          </div>
          
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="text-lg font-semibold mb-2">1. Acceptance of Terms</h3>
              <p>
                These terms and conditions constitute a legally binding agreement between you and 
                Rocket Business Ltd ("we," "us," or "our"). By accessing our website or purchasing 
                our products, you agree to be bound by these terms.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">2. Company Information</h3>
              <p>
                Rocket Business Ltd is a New Zealand company registered under NZCN: 1234567, 
                GST: 123-456-789, operating from Auckland, New Zealand.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">3. Modification of Terms</h3>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective 
                immediately upon posting on our website. Continued use of our services after 
                changes constitutes acceptance of the modified terms.
              </p>
            </div>
          </div>
        </section>

        {/* Product Terms */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Shield className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Product Terms</h2>
          </div>
          
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="text-lg font-semibold mb-2">4. Product Description</h3>
              <p className="mb-2">
                All rocket kits and accessories are intended for educational and recreational use only. 
                Our products are designed for hobbyists and educational institutions.
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Products must be used in accordance with included instructions</li>
                <li>Age restrictions apply to certain products</li>
                <li>Adult supervision required for minors</li>
                <li>Local regulations must be observed</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">5. Product Availability</h3>
              <p>
                Product availability is subject to stock levels. We reserve the right to 
                discontinue products or modify specifications without notice. In case of 
                unavailability, we will offer suitable alternatives or full refunds.
              </p>
            </div>
          </div>
        </section>

        {/* Purchase Terms */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Purchase Terms</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h3 className="text-lg font-semibold mb-2">6. Orders and Payment</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All prices are in NZD and include GST</li>
                <li>Payment required before dispatch</li>
                <li>We accept major credit cards and bank transfers</li>
                <li>Orders subject to acceptance and stock availability</li>
                <li>We reserve the right to cancel orders</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">7. Shipping and Delivery</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Delivery times are estimates, not guarantees</li>
                <li>Risk of loss passes upon delivery</li>
                <li>Shipping costs are additional unless stated</li>
                <li>International shipping subject to customs</li>
                <li>Special restrictions apply to hazardous materials</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Returns and Warranties */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Returns and Warranties</h2>
          
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="text-lg font-semibold mb-2">8. Return Policy</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <ul className="list-disc list-inside space-y-1">
                  <li>30-day return period for unused items in original packaging</li>
                  <li>Return shipping costs borne by customer unless item is defective</li>
                  <li>Refunds processed within 10 business days of receiving returned items</li>
                  <li>Some items (custom orders, opened motors) are not returnable</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">9. Warranties</h3>
              <p className="mb-2">
                We warrant that our products will be free from defects in materials and 
                workmanship for a period of 12 months from purchase date.
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Warranty Coverage:</strong> Defects in materials and manufacturing only. 
                  Does not cover damage from misuse, normal wear, or modifications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Liability and Safety */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Gavel className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Liability and Safety</h2>
          </div>
          
          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-400 p-4">
              <h3 className="text-lg font-semibold text-red-800 mb-2">10. Limitation of Liability</h3>
              <p className="text-red-700 text-sm">
                <strong>IMPORTANT:</strong> Rocket Business Ltd's liability is limited to the purchase 
                price of products. We are not liable for any indirect, incidental, special, or 
                consequential damages arising from the use of our products.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">11. Safety Requirements</h3>
              <div className="text-gray-700">
                <p className="mb-2">By purchasing rocket products, you acknowledge that:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Model rocketry involves inherent risks</li>
                  <li>You will follow all safety guidelines and instructions</li>
                  <li>You will comply with local laws and regulations</li>
                  <li>Adult supervision is required for minors</li>
                  <li>You use products at your own risk</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Intellectual Property */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
          
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="text-lg font-semibold mb-2">12. Copyright and Trademarks</h3>
              <p className="mb-2">
                All content on this website, including but not limited to text, graphics, logos, 
                images, and software, is the property of Rocket Business Ltd or its licensors 
                and is protected by copyright and trademark laws.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">13. Permitted Use</h3>
              <p>
                You may view and download content for personal, non-commercial use only. 
                Any other use requires written permission from Rocket Business Ltd.
              </p>
            </div>
          </div>
        </section>

        {/* Governing Law */}
        <section className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
          <div className="text-gray-700">
            <p className="mb-4">
              These terms and conditions are governed by and construed in accordance with 
              the laws of New Zealand. Any disputes arising under these terms shall be 
              subject to the exclusive jurisdiction of the New Zealand courts.
            </p>
            
            <div className="bg-white p-4 rounded border">
              <h3 className="font-semibold mb-2">Contact Information</h3>
              <p className="text-sm">
                For questions about these Terms and Conditions, contact us at:
                <br />
                <strong>Email:</strong> legal@rocketbusiness.co.nz
                <br />
                <strong>Phone:</strong> +64 9 123 4567
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;