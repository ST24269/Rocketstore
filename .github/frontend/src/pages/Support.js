import React, { useState } from 'react';
import { 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  Search,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Wrench,
  Shield,
  Package
} from 'lucide-react';

const Support = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: ''
  });

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Support form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      category: '',
      message: ''
    });
  };

  const faqs = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer: "Standard shipping within New Zealand takes 3-5 business days. Express shipping is available for 1-2 business day delivery. International orders typically take 7-14 business days depending on destination."
        },
        {
          question: "Can I track my order?",
          answer: "Yes! Once your order ships, you'll receive a tracking number via email. You can use this to track your package through our shipping partner's website."
        },
        {
          question: "What if my package is damaged?",
          answer: "If your package arrives damaged, please contact us within 48 hours with photos of the damage. We'll arrange for a replacement or refund immediately."
        }
      ]
    },
    {
      category: "Products",
      questions: [
        {
          question: "Are your rockets suitable for beginners?",
          answer: "Absolutely! We have a wide range of beginner-friendly kits marked with skill levels. Our Level 1 kits are perfect for first-time builders and include detailed instructions."
        },
        {
          question: "What motors are compatible with your kits?",
          answer: "Each kit specifies compatible motor types. We stock certified motors from Estes, Apogee, and other reputable manufacturers. Never use homemade or uncertified motors."
        },
        {
          question: "Do you provide building instructions?",
          answer: "Yes! Every kit includes detailed step-by-step instructions with illustrations. We also have video tutorials available on our website for popular kits."
        }
      ]
    },
    {
      category: "Safety",
      questions: [
        {
          question: "Where can I launch my rocket safely?",
          answer: "Launch only in open areas away from dry vegetation, buildings, and people. Check with local councils for any restrictions. We recommend joining a local rocketry club for organized launches."
        },
        {
          question: "What safety equipment do I need?",
          answer: "Essential safety equipment includes: fire extinguisher, first aid kit, electrical launch system with safety key, and proper recovery wadding. Never attempt to launch without proper safety equipment."
        },
        {
          question: "Can children build and launch rockets?",
          answer: "Yes, with proper adult supervision. Children under 14 should have direct adult assistance. Always follow age recommendations on kit packaging and ensure adults handle all motor installation and launching."
        }
      ]
    },
    {
      category: "Technical Support",
      questions: [
        {
          question: "My rocket's parachute won't deploy. What's wrong?",
          answer: "Common causes include: insufficient recovery wadding, packed too tightly, or damaged shock cord. Check our troubleshooting guide or contact us for detailed assistance."
        },
        {
          question: "How do I repair a damaged fin?",
          answer: "Small fin damage can be repaired with plastic cement or epoxy. For significant damage, replacement fins are available. We have detailed repair guides on our website."
        },
        {
          question: "My motor didn't ignite. Is it defective?",
          answer: "First, check your igniter connections and battery. If the igniter glows but motor doesn't start, wait 60 seconds before approaching. Contact the motor manufacturer if the motor is truly defective."
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
           q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Customer Support</h1>
        <p className="text-xl text-gray-600">
          We're here to help you with all your model rocketry needs
        </p>
      </div>

      {/* Quick Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-blue-50 p-6 rounded-lg text-center">
          <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Call Us</h3>
          <p className="text-blue-700 font-medium">+64 9 123 4567</p>
          <p className="text-sm text-blue-600 mt-1">Mon-Fri: 9AM-6PM</p>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg text-center">
          <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-green-800 mb-2">Email Us</h3>
          <p className="text-green-700 font-medium">support@rocketbusiness.co.nz</p>
          <p className="text-sm text-green-600 mt-1">Response within 24 hours</p>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-lg text-center">
          <MessageCircle className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-purple-800 mb-2">Live Chat</h3>
          <p className="text-purple-700 font-medium">Chat with an expert</p>
          <p className="text-sm text-purple-600 mt-1">Available during business hours</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FAQ Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            
            {/* Search Box */}
            <div className="relative mb-6">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search FAQs..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* FAQ Categories */}
            <div className="space-y-6">
              {filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    {category.category === "Orders & Shipping" && <Package className="w-5 h-5 mr-2 text-blue-600" />}
                    {category.category === "Products" && <BookOpen className="w-5 h-5 mr-2 text-green-600" />}
                    {category.category === "Safety" && <Shield className="w-5 h-5 mr-2 text-red-600" />}
                    {category.category === "Technical Support" && <Wrench className="w-5 h-5 mr-2 text-purple-600" />}
                    {category.category}
                  </h3>
                  
                  <div className="space-y-2">
                    {category.questions.map((faq, faqIndex) => {
                      const globalIndex = `${categoryIndex}-${faqIndex}`;
                      return (
                        <div key={faqIndex} className="border border-gray-200 rounded-lg">
                          <button
                            className="w-full px-4 py-3 text-left flex justify-between items-center hover:bg-gray-50"
                            onClick={() => toggleFaq(globalIndex)}
                          >
                            <span className="font-medium text-gray-800">{faq.question}</span>
                            {openFaq === globalIndex ? 
                              <ChevronDown className="w-5 h-5 text-gray-500" /> : 
                              <ChevronRight className="w-5 h-5 text-gray-500" />
                            }
                          </button>
                          {openFaq === globalIndex && (
                            <div className="px-4 pb-3 text-gray-600">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {filteredFaqs.length === 0 && searchTerm && (
              <div className="text-center py-8 text-gray-500">
                <HelpCircle className="w-12 h-12 mx-auto mb-3" />
                <p>No FAQs found matching your search.</p>
                <p className="text-sm mt-1">Try different keywords or contact us directly.</p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Form & Info */}
        <div className="space-y-6">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  name="category"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="">Select a category</option>
                  <option value="orders">Orders & Shipping</option>
                  <option value="products">Product Questions</option>
                  <option value="technical">Technical Support</option>
                  <option value="safety">Safety Questions</option>
                  <option value="returns">Returns & Refunds</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please describe your question or issue in detail..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Business Hours */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              Business Hours
            </h3>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-medium">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-medium">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium text-red-600">Closed</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <strong>Emergency Safety Line:</strong><br />
                  Available 24/7 for safety-related concerns
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-blue-600" />
              Our Location
            </h3>
            <div className="text-gray-700">
              <p className="font-medium">Rocket Business Ltd</p>
              <p>Auckland, New Zealand</p>
              <p className="mt-2 text-sm text-gray-600">
                We're proudly based in Auckland, serving rocket enthusiasts 
                across New Zealand and the Pacific region.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Links</h3>
            <div className="space-y-2">
              <a href="/safety" className="block text-blue-600 hover:text-blue-700 text-sm">
                → Safety Guidelines
              </a>
              <a href="/terms" className="block text-blue-600 hover:text-blue-700 text-sm">
                → Terms & Conditions
              </a>
              <a href="/returns" className="block text-blue-600 hover:text-blue-700 text-sm">
                → Returns Policy
              </a>
              <a href="/shipping" className="block text-blue-600 hover:text-blue-700 text-sm">
                → Shipping Information
              </a>
              <a href="/warranty" className="block text-blue-600 hover:text-blue-700 text-sm">
                → Warranty Information
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Support Resources */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Resources</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">User Manuals</h3>
            <p className="text-sm text-gray-600 mb-3">
              Detailed instructions and guides for all our products
            </p>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Browse Manuals →
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <Wrench className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Repair Guides</h3>
            <p className="text-sm text-gray-600 mb-3">
              Step-by-step repair and maintenance instructions
            </p>
            <button className="text-green-600 hover:text-green-700 text-sm font-medium">
              View Guides →
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Safety Resources</h3>
            <p className="text-sm text-gray-600 mb-3">
              Comprehensive safety information and best practices
            </p>
            <a href="/safety" className="text-red-600 hover:text-red-700 text-sm font-medium">
              Safety Center →
            </a>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <MessageCircle className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Community Forum</h3>
            <p className="text-sm text-gray-600 mb-3">
              Connect with other rocket enthusiasts and experts
            </p>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              Join Forum →
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mt-12 bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
        <div className="flex items-center mb-3">
          <Shield className="w-6 h-6 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-800">Emergency Safety Contact</h3>
        </div>
        <p className="text-red-700 mb-2">
          For immediate safety concerns or rocket-related emergencies:
        </p>
        <div className="font-medium text-red-800">
          <p>Emergency Hotline: +64 9 123 4567</p>
          <p>Email: emergency@rocketbusiness.co.nz</p>
        </div>
        <p className="text-sm text-red-600 mt-2">
          For life-threatening emergencies, always call 111 first.
        </p>
      </div>
    </div>
  );
};

export default Support;