import React, { useState } from 'react';
import { 
  Truck, 
  Package, 
  Clock, 
  MapPin, 
  Globe, 
  AlertTriangle,
  Zap,
  Shield,
  Calculator,
  Info,
  CheckCircle
} from 'lucide-react';

const Shipping = () => {
  const [shippingCalculator, setShippingCalculator] = useState({
    destination: 'domestic',
    weight: '',
    value: '',
    urgent: false
  });

  const [calculatedRate, setCalculatedRate] = useState(null);

  const handleCalculatorChange = (e) => {
    const { name, value, type, checked } = e.target;
    setShippingCalculator(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const calculateShipping = (e) => {
    e.preventDefault();
    const { destination, weight, urgent } = shippingCalculator;
    
    // Simple shipping calculation logic
    let baseRate = 0;
    if (destination === 'domestic') {
      baseRate = parseFloat(weight) * 2.5 + 5;
    } else if (destination === 'australia') {
      baseRate = parseFloat(weight) * 8 + 15;
    } else {
      baseRate = parseFloat(weight) * 12 + 25;
    }
    
    if (urgent) baseRate *= 2;
    
    setCalculatedRate({
      standard: baseRate.toFixed(2),
      express: (baseRate * 1.5).toFixed(2),
      urgent: urgent ? baseRate.toFixed(2) : (baseRate * 2).toFixed(2)
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Shipping Policy</h1>
        <p className="text-xl text-gray-600">
          Fast, reliable delivery for all your model rocketry needs
        </p>
      </div>

      {/* Quick Overview */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
        <div className="flex items-center mb-3">
          <Truck className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-blue-800">Free Shipping Available</h2>
        </div>
        <p className="text-blue-700">
          Free standard shipping on orders over $75 within New Zealand. 
          Express and international shipping options available.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Domestic Shipping */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-6">
              <MapPin className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">New Zealand Shipping</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full bg-gray-50 rounded-lg">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Service</th>
                    <th className="px-4 py-3 text-left font-semibold">Delivery Time</th>
                    <th className="px-4 py-3 text-left font-semibold">Cost</th>
                    <th className="px-4 py-3 text-left font-semibold">Tracking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium">Standard Delivery</div>
                        <div className="text-sm text-gray-500">New Zealand Post</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">3-5 business days</td>
                    <td className="px-4 py-3">
                      <div>$8.50</div>
                      <div className="text-sm text-green-600">Free over $75</div>
                    </td>
                    <td className="px-4 py-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium">Express Delivery</div>
                        <div className="text-sm text-gray-500">CourierPost</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">1-2 business days</td>
                    <td className="px-4 py-3">$15.00</td>
                    <td className="px-4 py-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium">Same Day Delivery</div>
                        <div className="text-sm text-gray-500">Auckland Metro only</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">Within 4 hours</td>
                    <td className="px-4 py-3">$25.00</td>
                    <td className="px-4 py-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* International Shipping */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-6">
              <Globe className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">International Shipping</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-3">Australia & Pacific</h3>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• <strong>Australia:</strong> 7-10 days, from $18</li>
                  <li>• <strong>Fiji:</strong> 10-15 days, from $25</li>
                  <li>• <strong>Cook Islands:</strong> 10-15 days, from $22</li>
                  <li>• <strong>Samoa:</strong> 12-18 days, from $28</li>
                </ul>
              </div>
              
              <div className="border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-3">Worldwide</h3>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• <strong>USA/Canada:</strong> 10-15 days, from $35</li>
                  <li>• <strong>UK/Europe:</strong> 12-18 days, from $40</li>
                  <li>• <strong>Asia:</strong> 8-14 days, from $32</li>
                  <li>• <strong>Other:</strong> 15-25 days, from $45</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-amber-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                <h3 className="font-semibold text-amber-800">International Shipping Notes</h3>
              </div>
              <ul className="text-sm text-amber-700 space-y-1">
                <li>• Customs duties and taxes are the customer's responsibility</li>
                <li>• Some rocket motors cannot be shipped internationally</li>
                <li>• Delivery times are estimates and may vary due to customs</li>
                <li>• Insurance recommended for high-value orders</li>
              </ul>
            </div>
          </section>

          {/* Shipping Restrictions */}
          <section className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-red-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Shipping Restrictions</h2>
            </div>
            
            <div className="space-y-6">
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">Hazardous Materials</h3>
                <p className="text-sm text-red-700 mb-2">
                  Rocket motors contain hazardous materials and have special shipping requirements:
                </p>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• Ground transportation only (no air freight)</li>
                  <li>• Special packaging and labeling required</li>
                  <li>• Limited to domestic shipping only</li>
                  <li>• Additional $12 hazmat fee applies</li>
                  <li>• Cannot ship to PO Boxes or rural addresses</li>
                </ul>
              </div>
              
              <div class="bg-yellow-50 p-4 rounded-lg">
                <h3 class="font-semibold text-yellow-800 mb-2">International Restrictions</h3>
                <ul class="text-sm text-yellow-700 space-y-1">
                  <li>• Rocket motors cannot be shipped internationally</li>
                  <li>• Some countries restrict model rocket imports</li>
                  <li>• Electronics may require special documentation</li>
                  <li>• Customer responsible for import regulations compliance</li>
                </ul>
              </div>
              
              <div class="bg-blue-50 p-4 rounded-lg">
                <h3 class="font-semibold text-blue-800 mb-2">Address Requirements</h3>
                <ul class="text-sm text-blue-700 space-y-1">
                  <li>• Provide complete and accurate shipping addresses</li>
                  <li>• Include apartment/unit numbers when applicable</li>
                  <li>• Hazmat items require physical addresses (no PO Boxes)</li>
                  <li>• Rural delivery may incur additional fees</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Processing Times */}
          <section class="bg-white p-6 rounded-lg shadow-lg">
            <div class="flex items-center mb-6">
              <Clock class="w-6 h-6 text-purple-600 mr-3" />
              <h2 class="text-2xl font-bold text-gray-900">Order Processing</h2>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 class="font-semibold text-gray-800 mb-3">Standard Processing</h3>
                <ul class="text-sm text-gray-700 space-y-2">
                  <li>• <strong>In-stock items:</strong> 1-2 business days</li>
                  <li>• <strong>Custom orders:</strong> 3-7 business days</li>
                  <li>• <strong>Back-ordered items:</strong> 2-4 weeks</li>
                  <li>• <strong>Special orders:</strong> 4-6 weeks</li>
                </ul>
              </div>
              
              <div>
                <h3 class="font-semibold text-gray-800 mb-3">Cut-off Times</h3>
                <ul class="text-sm text-gray-700 space-y-2">
                  <li>• <strong>Same-day processing:</strong> Order by 2:00 PM</li>
                  <li>• <strong>Express shipping:</strong> Order by 12:00 PM</li>
                  <li>• <strong>Weekend orders:</strong> Process Monday</li>
                  <li>• <strong>Holiday periods:</strong> Extended processing</li>
                </ul>
              </div>
            </div>
            
            <div class="mt-6 bg-green-50 p-4 rounded-lg">
              <div class="flex items-center mb-2">
                <Zap class="w-5 h-5 text-green-600 mr-2" />
                <h3 class="font-semibold text-green-800">Rush Processing Available</h3>
              </div>
              <p class="text-sm text-green-700">
                Need your order faster? Rush processing available for an additional $10. 
                Your order ships within 24 hours (business days only).
              </p>
            </div>
          </section>

          {/* Packaging */}
          <section class="bg-white p-6 rounded-lg shadow-lg">
            <div class="flex items-center mb-6">
              <Package class="w-6 h-6 text-gray-600 mr-3" />
              <h2 class="text-2xl font-bold text-gray-900">Packaging & Handling</h2>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="text-center p-4 bg-gray-50 rounded-lg">
                <Package class="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 class="font-semibold mb-2">Secure Packaging</h3>
                <p class="text-sm text-gray-600">
                  All items carefully packed with bubble wrap and protective materials
                </p>
              </div>
              
              <div class="text-center p-4 bg-gray-50 rounded-lg">
                <Shield class="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 class="font-semibold mb-2">Damage Protection</h3>
                <p class="text-sm text-gray-600">
                  Insurance included on all shipments over $100 value
                </p>
              </div>
              
              <div class="text-center p-4 bg-gray-50 rounded-lg">
                <Globe class="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h3 class="font-semibold mb-2">Eco-Friendly</h3>
                <p class="text-sm text-gray-600">
                  Recyclable packaging materials and minimal waste approach
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div class="space-y-6">
          {/* Shipping Calculator */}
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calculator class="w-5 h-5 mr-2 text-blue-600" />
              Shipping Calculator
            </h3>
            <form onSubmit={calculateShipping} class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Destination
                </label>
                <select
                  name="destination"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={shippingCalculator.destination}
                  onChange={handleCalculatorChange}
                >
                  <option value="domestic">New Zealand</option>
                  <option value="australia">Australia</option>
                  <option value="international">International</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  step="0.1"
                  min="0.1"
                  placeholder="e.g., 2.5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={shippingCalculator.weight}
                  onChange={handleCalculatorChange}
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Order Value ($)
                </label>
                <input
                  type="number"
                  name="value"
                  min="0"
                  placeholder="e.g., 150"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={shippingCalculator.value}
                  onChange={handleCalculatorChange}
                />
              </div>
              
              <div class="flex items-center">
                <input
                  type="checkbox"
                  name="urgent"
                  id="urgent"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  checked={shippingCalculator.urgent}
                  onChange={handleCalculatorChange}
                />
                <label htmlFor="urgent" class="ml-2 text-sm text-gray-700">
                  Rush processing
                </label>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Calculate Shipping
              </button>
            </form>
            
            {calculatedRate && (
              <div class="mt-4 p-4 bg-green-50 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-2">Estimated Costs:</h4>
                <div class="space-y-1 text-sm">
                  <div class="flex justify-between">
                    <span>Standard:</span>
                    <span class="font-medium">${calculatedRate.standard}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Express:</span>
                    <span class="font-medium">${calculatedRate.express}</span>
                  </div>
                  {shippingCalculator.urgent && (
                    <div class="flex justify-between text-blue-700">
                      <span>With Rush:</span>
                      <span class="font-medium">${calculatedRate.urgent}</span>
                    </div>
                  )}
                </div>
                <p class="text-xs text-green-600 mt-2">
                  Rates are estimates.
                </p>
              </div>
            )}
          </div>

          {/* Tracking Info */}
          <div class="bg-gray-50 rounded-lg p-6">
            <h3 class="font-semibold text-gray-900 mb-4">Track Your Order</h3>
            <div class="space-y-3 text-sm">
              <div class="flex items-center">
                <Info class="w-4 h-4 text-blue-500 mr-2" />
                <span>Tracking number sent via email</span>
              </div>
              <div class="flex items-center">
                <Info class="w-4 h-4 text-blue-500 mr-2" />
                <span>Real-time updates available</span>
              </div>
              <div class="flex items-center">
                <Info class="w-4 h-4 text-blue-500 mr-2" />
                <span>SMS notifications optional</span>
              </div>
            </div>
            <button class="w-full mt-4 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
              Track Package
            </button>
          </div>

          {/* Contact for Shipping */}
          <div class="bg-blue-50 rounded-lg p-6">
            <h3 class="font-semibold text-blue-900 mb-3">Shipping Questions?</h3>
            <div class="space-y-2 text-sm text-blue-700">
              <p>📧 shipping@rocketbusiness.co.nz</p>
              <p>📞 +64 9 123 4567</p>
              <p class="text-xs text-blue-600 mt-2">
                Mon-Fri 9AM-6PM NZST
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="font-semibold text-gray-900 mb-4">Quick Facts</h3>
            <div class="space-y-3 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-600">Free shipping threshold:</span>
                <span class="font-medium">$75 NZD</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Average processing:</span>
                <span class="font-medium">1-2 days</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Damage rate:</span>
                <span class="font-medium text-green-600"> 0.5%</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">On-time delivery:</span>
                <span class="font-medium text-green-600">98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div class="mt-12 bg-white rounded-lg shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Shipping FAQs</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-4">
            <div>
              <h3 class="font-semibold mb-2">Can I change my shipping address after ordering?</h3>
              <p class="text-sm text-gray-600">
                Address changes are possible before your order ships. Contact us immediately 
                to update your shipping information. Once shipped, address changes aren't possible.
              </p>
            </div>
            
            <div>
              <h3 class="font-semibold mb-2">What if my package is lost or stolen?</h3>
              <p class="text-sm text-gray-600">
                All shipments include tracking and insurance. If your package is confirmed 
                lost or stolen, we'll replace it at no charge. File a police report for theft claims.
              </p>
            </div>
            
            <div>
              <h3 class="font-semibold mb-2">Do you ship to rural addresses?</h3>
              <p class="text-sm text-gray-600">
                Yes, but rural delivery may take an additional 1-2 days and incur extra fees. 
                Hazardous materials cannot be shipped to some rural locations.
              </p>
            </div>
          </div>
          
          <div class="space-y-4">
            <div>
              <h3 class="font-semibold mb-2">Can I pick up my order in person?</h3>
              <p class="text-sm text-gray-600">
                Local pickup available in Auckland by appointment. Contact us to arrange 
                pickup after your order is ready. Save on shipping costs!
              </p>
            </div>
            
            <div>
              <h3 class="font-semibold mb-2">What about customs and duties?</h3>
              <p class="text-sm text-gray-600">
                International customers are responsible for all customs duties, taxes, and 
                clearance fees. We mark packages accurately but cannot predict fees.
              </p>
            </div>
            
            <div>
              <h3 class="font-semibold mb-2">Can I expedite an order already placed?</h3>
              <p class="text-sm text-gray-600">
                If your order hasn't shipped yet, we can often upgrade to express shipping 
                for the difference in cost. Contact us as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Holiday Notice */}
      <div class="mt-8 bg-amber-50 border-l-4 border-amber-400 p-6 rounded-lg">
        <div class="flex items-center mb-3">
          <Clock class="w-6 h-6 text-amber-600 mr-2" />
          <h3 class="font-semibold text-amber-800">Holiday Shipping Notice</h3>
        </div>
        <p class="text-amber-700 text-sm">
          During holiday periods (Christmas, New Year, Easter), processing times may be extended. 
          We recommend placing orders early and selecting express shipping for time-sensitive deliveries. 
          Check our homepage for current holiday schedules and cut-off dates.
        </p>
      </div>
    </div>
  );
};

export default Shipping;