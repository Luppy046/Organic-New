
import React, { useState, useMemo } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { fertilizers } from '../constants/fertilizers';
import { crops } from '../constants/crops';

const FertilizersPage: React.FC = () => {
  const { t, language } = useLocalization();
  const [filterCrop, setFilterCrop] = useState<string>('all');
  const [sortColumn, setSortColumn] = useState<string>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedFertilizers = useMemo(() => {
    let filtered = fertilizers;

    if (filterCrop !== 'all') {
      filtered = fertilizers.filter(f => f.crops.includes(filterCrop));
    }

    return filtered.sort((a, b) => {
      const aValue = (sortColumn === 'name' || sortColumn === 'type') ? a[sortColumn][language] : a.npk;
      const bValue = (sortColumn === 'name' || sortColumn === 'type') ? b[sortColumn][language] : b.npk;
      
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filterCrop, sortColumn, sortDirection, language]);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };
  
  const SortIcon: React.FC<{column: string}> = ({ column }) => {
    if (sortColumn !== column) return <span className="text-gray-400">↕</span>;
    return sortDirection === 'asc' ? <span className="text-green-700">↑</span> : <span className="text-green-700">↓</span>;
  }

  return (
    <div className="py-16 bg-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-900">{t('fertilizers_title')}</h1>
        <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Explore various organic fertilizers suitable for crops in Maharashtra. Filter by crop and sort the table to find the best options for your farm.
        </p>

        <div className="mb-6 flex justify-end">
          <div className="flex items-center space-x-2">
            <label htmlFor="crop-filter" className="font-medium text-green-800">{t('filter_by_crop')}:</label>
            <select
              id="crop-filter"
              value={filterCrop}
              onChange={(e) => setFilterCrop(e.target.value)}
              className="p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">{t('all_crops')}</option>
              {crops.map(crop => (
                <option key={crop.id} value={crop.id}>{crop.name[language]}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-green-100">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('name')}>
                  {t('fertilizer_table_name')} <SortIcon column="name" />
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('type')}>
                  {t('fertilizer_table_type')} <SortIcon column="type" />
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('npk')}>
                  {t('fertilizer_table_npk')} <SortIcon column="npk" />
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider">
                  {t('fertilizer_table_crops')}
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-bold text-green-800 uppercase tracking-wider">
                  {t('fertilizer_table_action')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedFertilizers.map((fertilizer) => (
                <tr key={fertilizer.id} className="hover:bg-green-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{fertilizer.name[language]}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{fertilizer.type[language]}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      {fertilizer.npk}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {fertilizer.crops.map(cropId => crops.find(c => c.id === cropId)?.name[language]).join(', ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <a href={fertilizer.buyLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-green-600 text-white font-bold py-2 px-4 rounded-full hover:bg-green-700 transition-transform duration-300 hover:scale-105">
                      {t('fertilizer_buy_btn')}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FertilizersPage;
