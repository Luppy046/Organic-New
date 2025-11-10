
import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { crops } from '../constants/crops';
import type { Crop } from '../types';

interface CalculationResult {
  estimatedProduction: number;
  grossIncome: number;
  netRevenue: number;
}

const CalculatorPage: React.FC = () => {
  const { t, language } = useLocalization();

  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(crops[0]);
  const [area, setArea] = useState<number>(1);
  const [selectedSeason, setSelectedSeason] = useState<string>(Object.keys(crops[0].seasons)[0]);
  const [pricePerKg, setPricePerKg] = useState<number>(crops[0].price_per_kg);
  const [inputCost, setInputCost] = useState<number>(30000);
  const [result, setResult] = useState<CalculationResult | null>(null);

  useEffect(() => {
    if (selectedCrop) {
      setPricePerKg(selectedCrop.price_per_kg);
      setSelectedSeason(Object.keys(selectedCrop.seasons)[0]);
    }
    setResult(null);
  }, [selectedCrop]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCrop || area <= 0 || pricePerKg <= 0 || inputCost < 0) {
      alert("Please fill in all fields with valid numbers.");
      return;
    }

    const seasonMultiplier = selectedCrop.seasons[selectedSeason].multiplier;
    const estimatedProduction = area * selectedCrop.yield_default_kg_ha * seasonMultiplier;
    const grossIncome = estimatedProduction * pricePerKg * (1 + selectedCrop.organic_premium);
    const netRevenue = grossIncome - inputCost;

    setResult({ estimatedProduction, grossIncome, netRevenue });
  };
  
  const handleCropChange = (cropId: string) => {
      const crop = crops.find(c => c.id === cropId) || null;
      setSelectedCrop(crop);
  }

  return (
    <div className="py-16 bg-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-900">{t('calculator_title')}</h1>
        <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Enter your farming details to get an approximate revenue estimation. All figures are illustrative and based on project data.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <form onSubmit={handleCalculate} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
            <div>
              <label htmlFor="crop" className="block text-sm font-medium text-gray-700">{t('calculator_crop')}</label>
              <select id="crop" onChange={(e) => handleCropChange(e.target.value)} value={selectedCrop?.id || ''} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                {crops.map(crop => (
                  <option key={crop.id} value={crop.id}>{crop.name[language]}</option>
                ))}
              </select>
            </div>
            {selectedCrop && (
                <div>
                  <label htmlFor="season" className="block text-sm font-medium text-gray-700">{t('calculator_season')}</label>
                  <select id="season" value={selectedSeason} onChange={e => setSelectedSeason(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                    {Object.entries(selectedCrop.seasons).map(([key, value]) => (
                        <option key={key} value={key}>{value[language]}</option>
                    ))}
                  </select>
                </div>
            )}
            <div>
              <label htmlFor="area" className="block text-sm font-medium text-gray-700">{t('calculator_area')}</label>
              <input type="number" id="area" value={area} onChange={(e) => setArea(parseFloat(e.target.value))} min="0.1" step="0.1" className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2" />
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">{t('calculator_price')}</label>
              <input type="number" id="price" value={pricePerKg} onChange={(e) => setPricePerKg(parseFloat(e.target.value))} min="1" step="1" className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2" />
            </div>
            <div>
              <label htmlFor="cost" className="block text-sm font-medium text-gray-700">{t('calculator_input_cost')}</label>
              <input type="number" id="cost" value={inputCost} onChange={(e) => setInputCost(parseFloat(e.target.value))} min="0" step="1000" className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2" />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              {t('calculator_calculate_btn')}
            </button>
          </form>

          {result && (
            <div className="bg-white p-8 rounded-lg shadow-lg sticky top-24">
              <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">{t('calculator_results_title')}</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-green-50 p-4 rounded-md">
                  <span className="font-medium text-gray-700">{t('est_production')}:</span>
                  <span className="font-bold text-lg text-green-900">{result.estimatedProduction.toFixed(2)} kg</span>
                </div>
                <div className="flex justify-between items-center bg-yellow-50 p-4 rounded-md">
                  <span className="font-medium text-gray-700">{t('gross_income')}:</span>
                  <span className="font-bold text-lg text-yellow-900">₹ {result.grossIncome.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between items-center bg-green-100 p-4 rounded-md border-2 border-green-600">
                  <span className="font-bold text-lg text-green-800">{t('net_revenue')}:</span>
                  <span className="font-extrabold text-2xl text-green-900">₹ {result.netRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
              </div>
               <p className="text-xs text-gray-500 mt-6 text-center">
                Note: These are approximate values for illustrative purposes. Actual results may vary based on market conditions, soil health, and farming practices. Organic premium of {selectedCrop?.organic_premium * 100}% is included.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculatorPage;
