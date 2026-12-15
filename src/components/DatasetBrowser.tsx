import React, { useState } from 'react';
import { IRIS_DATASET, SPECIES_INFO } from '../data/irisData';
import { IrisSpecies, IrisSample } from '../types';
import { Search, Filter, ArrowUpDown, Database, Download, Sparkles, Sliders } from 'lucide-react';

interface DatasetBrowserProps {
  onSelectSample?: (sepalLength: number, sepalWidth: number, petalLength: number, petalWidth: number) => void;
}

export const DatasetBrowser: React.FC<DatasetBrowserProps> = ({ onSelectSample }) => {
  const [speciesFilter, setSpeciesFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<keyof IrisSample>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Scatter plot feature selection
  const [xAxisFeature, setXAxisFeature] = useState<'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth'>('petalLength');
  const [yAxisFeature, setYAxisFeature] = useState<'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth'>('petalWidth');

  const featureLabels = {
    sepalLength: 'Sepal Length (cm)',
    sepalWidth: 'Sepal Width (cm)',
    petalLength: 'Petal Length (cm)',
    petalWidth: 'Petal Width (cm)',
  };

  const featureBounds = {
    sepalLength: { min: 4.0, max: 8.0 },
    sepalWidth:  { min: 2.0, max: 4.5 },
    petalLength: { min: 1.0, max: 7.0 },
    petalWidth:  { min: 0.1, max: 2.5 },
  };

  // Filter dataset
  const filteredData = IRIS_DATASET.filter((sample) => {
    const matchesSpecies = speciesFilter === 'all' || sample.species === speciesFilter;
    const matchesSearch =
      searchQuery === '' ||
      sample.id.toString().includes(searchQuery) ||
      sample.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sample.petalLength.toString().includes(searchQuery) ||
      sample.sepalLength.toString().includes(searchQuery);
    return matchesSpecies && matchesSearch;
  });

  // Sort dataset
  const sortedData = [...filteredData].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field: keyof IrisSample) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = 'id,sepalLength,sepalWidth,petalLength,petalWidth,species\n';
    const rows = sortedData.map(s => `${s.id},${s.sepalLength},${s.sepalWidth},${s.petalLength},${s.petalWidth},${s.species}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'iris_dataset.csv';
    a.click();
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              Fisher's Iris Flower Dataset
            </h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Complete 150 botanical observations collected by Ronald Fisher (1936). 50 specimens per species: Setosa, Versicolor, and Virginica.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition flex items-center space-x-2 shrink-0 self-start md:self-auto"
        >
          <Download className="w-4 h-4 text-indigo-400" />
          <span>Export Filtered CSV</span>
        </button>
      </div>

      {/* 2D Interactive Feature Scatter Plot */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-lg text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>2D Feature Distribution Scatter Plot</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select features for X & Y axes to visualize species separation boundaries. Click any point to load into predictor.
            </p>
          </div>

          {/* Feature Axis Selectors */}
          <div className="flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-bold px-1">X-Axis:</span>
              <select
                value={xAxisFeature}
                onChange={(e) => setXAxisFeature(e.target.value as any)}
                className="bg-slate-900 text-white rounded-lg p-1 font-semibold focus:outline-none"
              >
                <option value="petalLength">Petal Length</option>
                <option value="petalWidth">Petal Width</option>
                <option value="sepalLength">Sepal Length</option>
                <option value="sepalWidth">Sepal Width</option>
              </select>
            </div>

            <div className="flex items-center space-x-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-bold px-1">Y-Axis:</span>
              <select
                value={yAxisFeature}
                onChange={(e) => setYAxisFeature(e.target.value as any)}
                className="bg-slate-900 text-white rounded-lg p-1 font-semibold focus:outline-none"
              >
                <option value="petalWidth">Petal Width</option>
                <option value="petalLength">Petal Length</option>
                <option value="sepalLength">Sepal Length</option>
                <option value="sepalWidth">Sepal Width</option>
              </select>
            </div>
          </div>
        </div>

        {/* Scatter Canvas Area */}
        <div className="relative h-72 sm:h-80 bg-slate-950 rounded-2xl border border-slate-800 p-6 overflow-hidden">
          {/* Axis Labels */}
          <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] uppercase font-bold text-slate-400 tracking-widest pointer-events-none">
            {featureLabels[yAxisFeature]}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-slate-400 tracking-widest pointer-events-none">
            {featureLabels[xAxisFeature]}
          </div>

          {/* Plot Grid Lines */}
          <div className="absolute inset-10 border border-slate-800/80 pointer-events-none grid grid-cols-4 grid-rows-4">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="border-r border-b border-slate-800/40" />
            ))}
          </div>

          {/* Plot Data Points */}
          <div className="absolute inset-10">
            {IRIS_DATASET.map((sample) => {
              const xVal = sample[xAxisFeature];
              const yVal = sample[yAxisFeature];
              const xBound = featureBounds[xAxisFeature];
              const yBound = featureBounds[yAxisFeature];

              const xPct = ((xVal - xBound.min) / (xBound.max - xBound.min)) * 100;
              const yPct = 100 - ((yVal - yBound.min) / (yBound.max - yBound.min)) * 100; // inverted for SVG top-0

              const color = SPECIES_INFO[sample.species].color;

              return (
                <button
                  key={sample.id}
                  onClick={() => onSelectSample && onSelectSample(sample.sepalLength, sample.sepalWidth, sample.petalLength, sample.petalWidth)}
                  className="absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full transition-transform hover:scale-150 group z-10 focus:outline-none"
                  style={{
                    left: `${Math.max(2, Math.min(98, xPct))}%`,
                    top: `${Math.max(2, Math.min(98, yPct))}%`,
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}80`
                  }}
                  title={`Sample #${sample.id} (${sample.species}): ${featureLabels[xAxisFeature]}=${xVal}, ${featureLabels[yAxisFeature]}=${yVal}`}
                >
                  {/* Tooltip on Hover */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-white text-[11px] p-2 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-30 font-mono">
                    <div className="font-bold capitalize text-violet-300">#{sample.id} {sample.species}</div>
                    <div>{featureLabels[xAxisFeature]}: {xVal}</div>
                    <div>{featureLabels[yAxisFeature]}: {yVal}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="absolute top-3 right-3 bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl flex items-center space-x-3 text-xs font-semibold z-20">
            {Object.values(SPECIES_INFO).map((sp) => (
              <div key={sp.id} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sp.color }} />
                <span className="text-slate-300">{sp.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls: Search, Filter, Sort */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID or measurement..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Species Category Filter */}
          <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold text-slate-400 shrink-0">Category:</span>
            <button
              onClick={() => setSpeciesFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                speciesFilter === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              All (150)
            </button>
            <button
              onClick={() => setSpeciesFilter('setosa')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                speciesFilter === 'setosa'
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              Setosa (50)
            </button>
            <button
              onClick={() => setSpeciesFilter('versicolor')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                speciesFilter === 'versicolor'
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              Versicolor (50)
            </button>
            <button
              onClick={() => setSpeciesFilter('virginica')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                speciesFilter === 'virginica'
                  ? 'bg-amber-600 text-white border-amber-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              Virginica (50)
            </button>
          </div>

        </div>

        {/* Dataset Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => handleSort('id')}>
                  <div className="flex items-center space-x-1">
                    <span>ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => handleSort('sepalLength')}>
                  <div className="flex items-center space-x-1">
                    <span>Sepal Length (cm)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => handleSort('sepalWidth')}>
                  <div className="flex items-center space-x-1">
                    <span>Sepal Width (cm)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => handleSort('petalLength')}>
                  <div className="flex items-center space-x-1">
                    <span>Petal Length (cm)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => handleSort('petalWidth')}>
                  <div className="flex items-center space-x-1">
                    <span>Petal Width (cm)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Species Category</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/80">
              {sortedData.slice(0, 50).map((sample) => {
                const spInfo = SPECIES_INFO[sample.species];
                return (
                  <tr key={sample.id} className="hover:bg-slate-800/50 transition">
                    <td className="py-2.5 px-4 font-mono font-bold text-slate-400">
                      #{sample.id}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-semibold text-slate-200">
                      {sample.sepalLength.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-semibold text-slate-200">
                      {sample.sepalWidth.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-semibold text-indigo-300">
                      {sample.petalLength.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-semibold text-sky-300">
                      {sample.petalWidth.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 font-medium">
                      <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${spInfo.badgeBg}`}>
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: spInfo.color }} />
                        <span>{spInfo.name}</span>
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        onClick={() => onSelectSample && onSelectSample(sample.sepalLength, sample.sepalWidth, sample.petalLength, sample.petalWidth)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition text-[11px] font-semibold"
                      >
                        Load to Predictor
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {sortedData.length > 50 && (
          <p className="text-center text-xs text-slate-500 font-mono pt-2">
            Showing top 50 of {sortedData.length} matching observations.
          </p>
        )}
      </div>

    </div>
  );
};
