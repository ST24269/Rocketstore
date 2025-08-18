import React, { useState } from 'react';
import { 
  RotateCcw, 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  DollarSign,
  FileText,
  Mail
} from 'lucide-react';

const Returns = () => {
  const [returnForm, setReturnForm] = useState({
    orderNumber: '',
    email: '',
    reason: '',
    description: '',
    itemCondition: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReturnForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Return request submitted:', returnForm);
    alert('Return request submitted! We\'ll send you return instructions via email within 24 hours.');
    setReturnForm({
      orderNumber: '',
      email: '',
      reason: '',
      description: '',
      itemCondition: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Returns & Refunds</h1>
        <p className="text-xl text-gray-600">
          Easy returns with our 30-day satisfaction guarantee
        </p>
      </div>

      {/* Quick Overview */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
        <div className="flex items-center mb-3">
          <RotateCcw className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-blue-800">30-Day Return Policy</h2>
        </div>
        <p className="text-blue-700">
          We stand behind the quality of our products. If you're not completely satisfied, 
          return most items within 30 days for a full refund or exchange.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Return Process */}
        <div className="lg:col-span-2 space-y-8">
          {/* Eligible Items */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Can Be Returned?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-green-800">✓ Returnable Items</h3>
                    <ul className="text-sm text-gray-700 space-y-1 mt-2">
                      <li>• Unopened rocket kits in original packaging</li>
                      <li>• Unused tools and accessories</li>
                      <li>• Defective or damaged items</li>
                      <li>• Wrong items shipped</li>
                      <li>• Recovery systems (unused)</li>
                      <li>• Launch equipment (unused)</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-red-800">✗ Non-Returnable Items</h3>
                    <ul className="text-sm text-gray-700 space-y-1 mt-2">
                      <li>• Used or fired rocket motors</li>
                      <li>• Built or partially built kits</li>
                      <li>• Custom or personalized items</li>
                      <li>• Hazardous materials</li>
                      <li>• Items damaged by customer</li>
                      <li>• Sale or clearance items (final sale)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Return Process Steps */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Return Process</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Request Return Authorization</h3>
                  <p className="text-gray-600 text-sm">
                    Submit a return request using the form on this page or contact our support team. 
                    You'll receive a Return Authorization Number (RAN) within 24 hours.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Package Your Return</h3>
                  <p className="text-gray-600 text-sm">
                    Pack items securely in original packaging if possible. Include your RAN number 
                    and reason for return. Remove any personal information.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Ship Your Return</h3>
                  <p className="text-gray-600 text-sm">
                    Use the prepaid return label we provide (for defective items) or your preferred 
                    shipping method. We recommend tracking and insurance for valuable returns.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Processing & Refund</h3>
                  <p className="text-gray-600 text-sm">
                    We'll inspect your return within 3-5 business days and process your refund 
                    or exchange. Refunds appear in 5-10 business days depending on your bank.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Return Conditions */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Return Conditions</h2>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                  <h3 className="font-semibold text-yellow-800">Time Limits</h3>
                </div>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Standard returns: 30 days from delivery date</li>
                  <li>• Defective items: 12 months warranty period</li>
                  <li>• Holiday purchases: Extended to January 31st</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <Package className="w-5 h-5 text-green-600 mr-2" />
                  <h3 className="font-semibold text-green-800">Item Condition</h3>
                </div>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Items must be in original, sellable condition</li>
                  <li>• Original packaging and accessories included</li>
                  <li>• No signs of use, wear, or modification</li>
                </ul>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                  <h3 className="font-semibold text-red-800">Safety Notice</h3>
                </div>
                <p className="text-sm text-red-700">
                  Never return used motors or hazardous materials. Contact us for proper disposal 
                  instructions. Returns containing hazardous materials will be rejected.
                </p>
              </div>
            </div>
          </section>

          {/* Refund Information */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Refund & Exchange Options</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-blue-200 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                  <h3 className="font-semibold text-blue-800">Refunds</h3>
                </div>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Full refund to original payment method</li>
                  <li>• Processing time: 3-5 business days</li>
                  <li>• Bank processing: 5-10 business days</li>
                  <li>• Original shipping costs non-refundable*</li>
                </ul>
                <p className="text-xs text-gray-500 mt-2">
                  *Except for defective or wrong items
                </p>
              </div>
              
              <div className="border border-green-200 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <RotateCcw className="w-5 h-5 text-green-600 mr-2" />
                  <h3 className="font-semibold text-green-800">Exchanges</h3>
                </div>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Free exchanges for defective items</li>
                  <li>• Size/color exchanges subject to availability</li>
                  <li>• Price differences apply for upgrades</li>
                  <li>• Expedited shipping for replacements</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Return Request Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Request a Return</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Order Number *
                </label>
                <input
                  type="text"
                  name="orderNumber"
                  required
                  placeholder="RB-2024-001234"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={returnForm.orderNumber}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={returnForm.email}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason for Return *
                </label>
                <select
                  name="reason"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={returnForm.reason}
                  onChange={handleInputChange}
                >
                  <option value="">Select a reason</option>
                  <option value="defective">Defective/Damaged</option>
                  <option value="wrong-item">Wrong Item Shipped</option>
                  <option value="not-as-described">Not as Described</option>
                  <option value="changed-mind">Changed Mind</option>
                  <option value="better-price">Found Better Price</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Item Condition
                </label>
                <select
                  name="itemCondition"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={returnForm.itemCondition}
                  onChange={handleInputChange}
                >
                  <option value="">Select condition</option>
                  <option value="unopened">Unopened/New</option>
                  <option value="opened-unused">Opened but Unused</option>
                  <option value="lightly-used">Lightly Used</option>
                  <option value="defective">Defective/Damaged</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="Please describe the issue or reason for return..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={returnForm.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit Return Request
              </button>
            </form>
          </div>

          {/* Quick Stats */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Return Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Average Processing:</span>
                <span className="font-medium">3-5 days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Customer Satisfaction:</span>
                <span className="font-medium text-green-600">98%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Return Rate:</span>
                <span className="font-medium"> 2%</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-3">Need Help?</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-blue-700">
                <Mail className="w-4 h-4 mr-2" />
                <span>returns@rocketbusiness.co.nz</span>
              </div>
              <div className="flex items-center text-blue-700">
                <FileText className="w-4 h-4 mr-2" />
                <span>+64 9 123 4567</span>
              </div>
            </div>
            <p className="text-xs text-blue-600 mt-3">
              Our return specialists are available Mon-Fri, 9AM-6PM
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Return FAQs</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Who pays for return shipping?</h3>
            <p className="text-sm text-gray-600 mb-4">
              For defective items or our errors, we provide prepaid return labels. 
              For other returns, customers are responsible for return shipping costs.
            </p>
            
            <h3 className="font-semibold mb-2">Can I return international orders?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Yes, but customers pay return shipping and any customs fees. 
              We recommend contacting us first to discuss the best return method.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">What if I lost my receipt?</h3>
            <p className="text-sm text-gray-600 mb-4">
              No problem! We can look up your order using your email address or 
              order number. Digital receipts are always available in your account.
            </p>
            
            <h3 className="font-semibold mb-2">Can I exchange for a different product?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Yes! We can process exchanges for different products. Any price 
              difference will be charged or refunded accordingly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;