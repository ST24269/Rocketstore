import React from 'react';
import { Shield, Award, Users, Rocket } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Rocket Business</h1>
        <p className="text-xl text-gray-600">
          Your trusted partner for premium rocket kits and accessories since 2025
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg mb-12">
        <div className="flex items-center justify-center mb-6">
          <Rocket className="w-16 h-16" />
        </div>
        <h2 className="text-3xl font-bold text-center mb-4">Our Mission</h2>
        <p className="text-lg text-center leading-relaxed">
          To inspire the next generation of aerospace enthusiasts by providing high-quality, 
          safe, and educational rocket kits that make the wonders of rocketry accessible to everyone.
        </p>
      </div>

      {/* Values Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6 bg-white rounded-lg shadow-lg">
          <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">Safety First</h3>
          <p className="text-gray-600">
            Every product meets strict safety standards and comes with comprehensive 
            safety guidelines to ensure responsible rocketry.
          </p>
        </div>
        
        <div className="text-center p-6 bg-white rounded-lg shadow-lg">
          <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">Premium Quality</h3>
          <p className="text-gray-600">
            We source only the finest materials and components to deliver 
            rocket kits that perform reliably and exceed expectations.
          </p>
        </div>
        
        <div className="text-center p-6 bg-white rounded-lg shadow-lg">
          <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">Community Focus</h3>
          <p className="text-gray-600">
            Building a community of rocket enthusiasts through education, 
            support, and shared passion for aerospace exploration.
          </p>
        </div>
      </div>

      {/* Company Story */}
      <div className="bg-gray-50 p-8 rounded-lg mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="mb-4">
            Founded in 2025 in Auckland, New Zealand, Rocket Business began with a simple vision: 
            to make high-quality model rocketry accessible to enthusiasts of all skill levels. 
            Our founders, passionate about aerospace and education, recognized the need for 
            reliable, safe, and inspiring rocket kits in the New Zealand market.
          </p>
          <p className="mb-4">
            From our early days as a small startup, we've grown into New Zealand's premier 
            supplier of rocket kits and accessories. We've built strong relationships with 
            leading manufacturers worldwide, ensuring our customers have access to the latest 
            innovations in model rocketry.
          </p>
          <p>
            Today, we serve customers across New Zealand and the Pacific region, from 
            beginner rocketeers taking their first steps into the hobby to advanced enthusiasts 
            pursuing complex multi-stage designs. Our commitment to safety, quality, and 
            customer service remains at the heart of everything we do.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
            <div className="space-y-2 text-gray-600">
              <p><strong>Phone:</strong> +64 9 123 4567</p>
              <p><strong>Email:</strong> info@rocketbusiness.co.nz</p>
              <p><strong>Address:</strong> Auckland, New Zealand</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Business Hours</h3>
            <div className="space-y-2 text-gray-600">
              <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
              <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
              <p><strong>Sunday:</strong> Closed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;