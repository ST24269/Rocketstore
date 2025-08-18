import React from 'react';
import { AlertTriangle, Shield, Eye, Users, Wind, Zap } from 'lucide-react';

const Safety = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Safety Guidelines</h1>
        <p className="text-xl text-gray-600">
          Essential safety information for responsible model rocketry
        </p>
      </div>

      <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
        <div className="flex items-center mb-3">
          <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
          <h2 className="text-xl font-semibold text-red-800">Safety First</h2>
        </div>
        <p className="text-red-700">
          <strong>READ ALL SAFETY INSTRUCTIONS BEFORE USE.</strong> Model rocketry is a safe and 
          educational hobby when proper safety guidelines are followed. Failure to follow safety 
          guidelines can result in serious injury or property damage.
        </p>
      </div>

      <div className="space-y-8">
        {/* NAR Safety Code */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Shield className="w-6 h-6 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">NAR Safety Code</h2>
          </div>
          
          <p className="text-gray-700 mb-4">
            We follow the National Association of Rocketry (NAR) Safety Code, 
            internationally recognized standards for model rocket safety:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-green-800">1. Certified Motors Only</h3>
                <p className="text-sm text-gray-700">
                  Use only certified, commercially-manufactured model rocket motors.
                </p>
              </div>
              
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-green-800">2. Safe Materials</h3>
                <p className="text-sm text-gray-700">
                  Construct rockets of lightweight, non-metal parts only.
                </p>
              </div>
              
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-green-800">3. Recovery System</h3>
                <p className="text-sm text-gray-700">
                  Always use a recovery system like a parachute or streamer.
                </p>
              </div>
              
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-green-800">4. Safe Payloads</h3>
                <p className="text-sm text-gray-700">
                  Never put flammable or explosive payloads in rockets.
                </p>
              </div>
              
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-green-800">5. Electrical Ignition</h3>
                <p className="text-sm text-gray-700">
                  Use electrical launch systems with safety interlock key.
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-blue-800">6. Safe Launch Site</h3>
                <p className="text-sm text-gray-700">
                  Launch only from appropriate, open areas away from dry vegetation.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-blue-800">7. Safe Weather</h3>
                <p className="text-sm text-gray-700">
                  Never launch in dry conditions or high winds.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-blue-800">8. Safety Distance</h3>
                <p className="text-sm text-gray-700">
                  Maintain minimum safe distances from spectators and property.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-blue-800">9. Recovery Wait</h3>
                <p className="text-sm text-gray-700">
                  Wait for rocket to return before approaching launch area.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-blue-800">10. STEM Education</h3>
                <p className="text-sm text-gray-700">
                  Use model rockets for education and recreation only.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pre-Launch Safety */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Eye className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Pre-Launch Safety Checklist</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-orange-800">Rocket Inspection</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Fins securely attached</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Recovery system properly packed</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Motor properly installed</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Igniter properly inserted</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">No damage to body tube</span>
                </label>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3 text-orange-800">Launch Site</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Clear launch area (minimum distances)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Wind speed under 20 mph</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">No dry grass or flammable materials</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Launch system functional with safety key</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" disabled />
                  <span className="text-sm">Fire extinguisher available</span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Distances */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Users className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Minimum Safety Distances</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-50 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Motor Type</th>
                  <th className="px-4 py-3 text-left font-semibold">Spectator Distance</th>
                  <th className="px-4 py-3 text-left font-semibold">Launch Site Diameter</th>
                  <th className="px-4 py-3 text-left font-semibold">Recovery Area</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 font-medium">A, B, C Motors</td>
                  <td className="px-4 py-3">15 feet (5m)</td>
                  <td className="px-4 py-3">500 feet (150m)</td>
                  <td className="px-4 py-3">400 feet (120m)</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">D Motors</td>
                  <td className="px-4 py-3">100 feet (30m)</td>
                  <td className="px-4 py-3">1000 feet (300m)</td>
                  <td className="px-4 py-3">500 feet (150m)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">E, F Motors</td>
                  <td className="px-4 py-3">200 feet (60m)</td>
                  <td className="px-4 py-3">1500 feet (500m)</td>
                  <td className="px-4 py-3">750 feet (225m)</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">G+ Motors</td>
                  <td className="px-4 py-3">300+ feet (90m+)</td>
                  <td className="px-4 py-3">2500+ feet (750m+)</td>
                  <td className="px-4 py-3">1000+ feet (300m+)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Weather Conditions */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Wind className="w-6 h-6 text-gray-700 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Weather Safety</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">✓ Good Conditions</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>Wind speed: 0-15 mph</li>
                <li>Clear or partly cloudy</li>
                <li>Humidity above 60%</li>
                <li>No precipitation</li>
                <li>Stable atmospheric conditions</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold text-yellow-800 mb-2">⚠ Caution</h3>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>Wind speed: 15-20 mph</li>
                <li>Gusty conditions</li>
                <li>Low humidity (30-60%)</li>
                <li>Recently dry conditions</li>
                <li>Temperature inversions</li>
              </ul>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">✗ No Launch</h3>
              <ul className="text-sm text-red-700 space-y-1">
                <li>Wind speed over 20 mph</li>
                <li>Lightning or storms</li>
                <li>Humidity below 30%</li>
                <li>Extreme fire danger</li>
                <li>Poor visibility</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Emergency Procedures */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 text-red-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Emergency Procedures</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">Motor Malfunction</h3>
              <ul className="text-sm text-red-700 space-y-1">
                <li>Wait 60 seconds before approaching</li>
                <li>Do not remove motor from rocket</li>
                <li>Soak in water if motor is hot</li>
                <li>Contact manufacturer if motor fails to ignite</li>
              </ul>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="font-semibold text-orange-800 mb-2">Fire Emergency</h3>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>Use fire extinguisher immediately</li>
                <li>Call emergency services (111)</li>
                <li>Evacuate the area if fire spreads</li>
                <li>Have emergency contacts ready</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Recovery Issues</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>Mark landing location before approaching</li>
                <li>Check for damage before handling</li>
                <li>Allow motor to cool completely</li>
                <li>Never climb trees or enter private property</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-2">Injury Protocol</h3>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>Administer first aid if trained</li>
                <li>Call emergency services for serious injuries</li>
                <li>Have first aid kit available</li>
                <li>Document incident for future reference</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Legal Requirements */}
        <section className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Legal Requirements (New Zealand)</h2>
          
          <div className="space-y-4 text-gray-700">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Launch Permits</h3>
              <p className="text-sm text-blue-700">
                High-power rockets (over G motor class) may require permits from the 
                Civil Aviation Authority of New Zealand (CAA). Check current regulations 
                before launching powerful rockets.
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Insurance</h3>
              <p className="text-sm text-green-700">
                Consider liability insurance for rocket activities. Some clubs provide 
                group coverage for members launching at organized events.
              </p>
            </div>
            
            <div className="bg-amber-50 p-4 rounded-lg">
              <h3 className="font-semibold text-amber-800 mb-2">Local Council Rules</h3>
              <p className="text-sm text-amber-700">
                Always check with local councils about restrictions on rocket launches 
                in your area. Some areas may have fire danger restrictions or noise ordinances.
              </p>
            </div>
          </div>
        </section>

        {/* Contact for Safety */}
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Safety Questions?</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about rocket safety or need clarification on any 
            safety procedures, please don't hesitate to contact us:
          </p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="space-y-2 text-blue-700">
              <p><strong>Safety Hotline:</strong> +64 9 123 4567</p>
              <p><strong>Email:</strong> safety@rocketbusiness.co.nz</p>
              <p><strong>Emergency:</strong> Call 111 (Fire, Police, Ambulance)</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Safety;