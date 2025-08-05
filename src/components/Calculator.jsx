import React, { useState } from 'react';
import { Car, Zap, UtensilsCrossed, Trash2, Plus } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Calculator = () => {
  const { addEntry, addAlert } = useApp();
  const [activeCategory, setActiveCategory] = useState('transport');
  const [formData, setFormData] = useState({
    type: '',
    amount: '',
    unit: '',
    description: ''
  });

  const categories = {
    transport: {
      icon: Car,
      label: 'Transport',
      color: 'bg-blue-500',
      items: [
        { type: 'car-petrol', label: 'Car (Petrol)', unit: 'km', factor: 0.21 },
        { type: 'car-diesel', label: 'Car (Diesel)', unit: 'km', factor: 0.17 },
        { type: 'car-electric', label: 'Car (Electric)', unit: 'km', factor: 0.05 },
        { type: 'bus', label: 'Bus', unit: 'km', factor: 0.08 },
        { type: 'train', label: 'Train', unit: 'km', factor: 0.04 },
        { type: 'flight-domestic', label: 'Flight (Domestic)', unit: 'km', factor: 0.25 },
        { type: 'flight-international', label: 'Flight (International)', unit: 'km', factor: 0.18 }
      ]
    },
    energy: {
      icon: Zap,
      label: 'Energy',
      color: 'bg-yellow-500',
      items: [
        { type: 'electricity', label: 'Electricity', unit: 'kWh', factor: 0.5 },
        { type: 'natural-gas', label: 'Natural Gas', unit: 'm³', factor: 2.0 },
        { type: 'heating-oil', label: 'Heating Oil', unit: 'liters', factor: 2.7 },
        { type: 'coal', label: 'Coal', unit: 'kg', factor: 2.4 }
      ]
    },
    food: {
      icon: UtensilsCrossed,
      label: 'Food',
      color: 'bg-green-500',
      items: [
        { type: 'beef', label: 'Beef', unit: 'kg', factor: 27.0 },
        { type: 'pork', label: 'Pork', unit: 'kg', factor: 12.1 },
        { type: 'chicken', label: 'Chicken', unit: 'kg', factor: 6.9 },
        { type: 'fish', label: 'Fish', unit: 'kg', factor: 6.1 },
        { type: 'dairy', label: 'Dairy', unit: 'kg', factor: 3.2 },
        { type: 'vegetables', label: 'Vegetables', unit: 'kg', factor: 2.0 },
        { type: 'fruits', label: 'Fruits', unit: 'kg', factor: 1.1 }
      ]
    },
    waste: {
      icon: Trash2,
      label: 'Waste',
      color: 'bg-red-500',
      items: [
        { type: 'general-waste', label: 'General Waste', unit: 'kg', factor: 0.5 },
        { type: 'recycling', label: 'Recycling', unit: 'kg', factor: 0.1 },
        { type: 'organic-waste', label: 'Organic Waste', unit: 'kg', factor: 0.3 }
      ]
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const selectedItem = categories[activeCategory].items.find(item => item.type === formData.type);
    if (!selectedItem || !formData.amount) return;

    const emissions = parseFloat(formData.amount) * selectedItem.factor;
    
    addEntry({
      category: activeCategory,
      type: selectedItem.label,
      amount: parseFloat(formData.amount),
      unit: selectedItem.unit,
      emissions,
      date: new Date().toISOString(),
      description: formData.description
    });

    addAlert({
      type: 'achievement',
      title: 'Entry Added',
      message: `Added ${selectedItem.label} activity with ${emissions.toFixed(1)} kg CO₂ emissions`,
      isRead: false,
      priority: 'low'
    });

    setFormData({ type: '', amount: '', unit: '', description: '' });
  };

  const selectedItem = categories[activeCategory].items.find(item => item.type === formData.type);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Carbon Calculator</h1>
        <p className="text-gray-600 mt-2">Calculate your carbon footprint for different activities</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
            <div className="space-y-2">
              {Object.entries(categories).map(([key, category]) => {
                const Icon = category.icon;
                const isActive = activeCategory === key;
                
                return (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                      isActive 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${category.color} bg-opacity-20`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              {React.createElement(categories[activeCategory].icon, { 
                className: "h-6 w-6 text-gray-700" 
              })}
              <h2 className="text-lg font-semibold text-gray-900">
                {categories[activeCategory].label} Calculator
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                >
                  <option value="">Select an activity</option>
                  {categories[activeCategory].items.map((item) => (
                    <option key={item.type} value={item.type}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Enter amount"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={selectedItem?.unit || ''}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
                    readOnly
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  rows={3}
                  placeholder="Add any additional details..."
                />
              </div>

              {selectedItem && formData.amount && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-emerald-800">
                      Estimated CO₂ Emissions:
                    </span>
                    <span className="text-lg font-bold text-emerald-900">
                      {(parseFloat(formData.amount) * selectedItem.factor).toFixed(2)} kg
                    </span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Add Entry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;