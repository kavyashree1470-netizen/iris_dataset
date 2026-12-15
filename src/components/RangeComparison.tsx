import React from 'react';
import { SPECIES_INFO, DATASET_FEATURE_BOUNDS } from '../data/irisData';
import { IrisSpecies } from '../types';
import { Info, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface RangeComparisonProps {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  predictedSpecies?: IrisSpecies;
  onSelectPreset?: (sepalLength: number, sepalWidth: number, petalLength: number, petalWidth: number) => void;
}

export const RangeComparison: React.FC<RangeComparisonProps> = ({
  sepalLength,
  sepalWidth,
  petalLength,
  petalWidth,
  predictedSpecies,
  onSelectPreset
}) => {
  const speciesKeys: IrisSpecies[] = ['setosa', 'versicolor', 'virginica'];

  const features = [
    { key: 'sepalLength', label: 'Sepal Length', value: sepalLength, unit: 'cm', bounds: DATASET_FEATURE_BOUNDS.sepalLength },
    { key: 'sepalWidth', label: 'Sepal Width', value: sepalWidth, unit: 'cm', bounds: DATASET_FEATURE_BOUNDS.sepalWidth },
    { key: 'petalLength', label: 'Petal Length', value: petalLength, unit: 'cm', bounds: DATASET_FEATURE_BOUNDS.petalLength },
    { key: 'petalWidth', label: 'Petal Width', value: petalWidth, unit: 'cm', bounds: DATASET_FEATURE_BOUNDS.petalWidth },
  ] as const;

  // Helper to calculate percentage position on spectrum
  const getPercentage = (val: number, minBound: number, maxBound: number) => {
    const clamped = Math.max(minBound, Math.min(maxBound, val));
    return ((clamped - minBound) / (maxBound - minBound)) * 100;
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                Species Feature Range Definitions
              </h2>
            </div>
            <p className="text-slate-400 text-sm mt-1 max-w-3xl">
              Botanical measurements define distinctive range intervals for each Iris species. 
              Below, compare typical ranges for <strong className="text-violet-400">Iris Setosa</strong>, <strong className="text-sky-400">Iris Versicolor</strong>, and <strong className="text-amber-400">Iris Virginica</strong>, and track where your live input values fall on the spectrum.
            </p>
          </div>

          {/* Quick Preset Buttons */}
          {onSelectPreset && (
            <div className="flex items-center space-x-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/60">
              <span className="text-xs font-semibold text-slate-400 px-2">Load Typical Sample:</span>
              <button
                onClick={() => onSelectPreset(5.0, 3.4, 1.5, 0.2)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 border border-violet-500/40 transition"
              >
                Setosa
              </button>
              <button
                onClick={() => onSelectPreset(5.9, 2.8, 4.2, 1.3)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border border-sky-500/40 transition"
              >
                Versicolor
              </button>
              <button
                onClick={() => onSelectPreset(6.6, 3.0, 5.5, 2.0)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 transition"
              >
                Virginica
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Visual Spectrum Bars for Each Feature */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {features.map((feat) => {
          const currentVal = feat.value;
          const { min: globalMin, max: globalMax } = feat.bounds;
          const currentPosPct = getPercentage(currentVal, globalMin, globalMax);

          return (
            <div
              key={feat.key}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-100 text-base flex items-center space-x-2">
                    <span>{feat.label}</span>
                    <span className="text-xs font-normal text-slate-400">({feat.unit})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Dataset bounds: {globalMin} {feat.unit} – {globalMax} {feat.unit}
                  </p>
                </div>

                {/* Live Input Badge */}
                <div className="bg-indigo-950/80 border border-indigo-500/40 px-3 py-1.5 rounded-xl text-right">
                  <span className="text-[10px] text-indigo-300 uppercase font-bold tracking-wider block">
                    Your Input
                  </span>
                  <span className="font-mono text-lg font-bold text-indigo-200">
                    {currentVal.toFixed(1)} {feat.unit}
                  </span>
                </div>
              </div>

              {/* Range Spectrum Bar */}
              <div className="space-y-3 pt-2">
                {speciesKeys.map((spKey) => {
                  const sp = SPECIES_INFO[spKey];
                  const range = sp.ranges[feat.key];
                  const rangeMinPct = getPercentage(range.min, globalMin, globalMax);
                  const rangeMaxPct = getPercentage(range.max, globalMax, globalMax);
                  const rangeWidthPct = Math.max(2, rangeMaxPct - rangeMinPct);

                  const meanPct = getPercentage(range.mean, globalMin, globalMax);

                  // Check if current value falls in range
                  const inRange = currentVal >= range.min && currentVal <= range.max;
                  const isWinner = predictedSpecies === spKey;

                  return (
                    <div key={spKey} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <div className="flex items-center space-x-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block"
                            style={{ backgroundColor: sp.color }}
                          />
                          <span className={isWinner ? 'font-bold text-white' : 'text-slate-300'}>
                            {sp.name}
                          </span>
                          {inRange && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                              Matches
                            </span>
                          )}
                        </div>

                        <span className="font-mono text-slate-400">
                          {range.min} – {range.max} {feat.unit} (mean: {range.mean})
                        </span>
                      </div>

                      {/* Spectrum Track */}
                      <div className="relative h-6 bg-slate-800/90 rounded-lg overflow-hidden border border-slate-700/60">
                        {/* Species typical range block */}
                        <div
                          className="absolute top-1 bottom-1 rounded opacity-75 transition-all"
                          style={{
                            left: `${rangeMinPct}%`,
                            width: `${rangeWidthPct}%`,
                            backgroundColor: sp.color,
                          }}
                          title={`${sp.name} Range: ${range.min} - ${range.max} ${feat.unit}`}
                        >
                          {/* Mean Marker Line */}
                          <div
                            className="absolute top-0 bottom-0 w-0.5 bg-white/90"
                            style={{ left: `${((range.mean - range.min) / (range.max - range.min)) * 100}%` }}
                            title={`Mean: ${range.mean}`}
                          />
                        </div>

                        {/* User Input Cursor Line */}
                        <div
                          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg shadow-white/50 z-20 transform -translate-x-1/2 transition-all duration-300"
                          style={{ left: `${currentPosPct}%` }}
                        >
                          <div className="w-2 h-2 rounded-full bg-white -mt-0.5 -ml-0.5 shadow" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Range Analysis Note */}
              <div className="bg-slate-800/50 rounded-xl p-2.5 text-xs text-slate-300 border border-slate-700/40 flex items-center space-x-2">
                <Info className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>
                  {currentVal < 2.0 && feat.key === 'petalLength' ? (
                    <strong className="text-violet-300">Petal length &lt; 2.0 cm is uniquely characteristic of Iris Setosa.</strong>
                  ) : currentVal > 5.2 && feat.key === 'petalLength' ? (
                    <strong className="text-amber-300">Petal length &gt; 5.2 cm points heavily to Iris Virginica.</strong>
                  ) : (
                    <span>
                      Input cursor (white vertical line) shows relative positioning against the 3 species density spans.
                    </span>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comprehensive Range Definition Summary Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-lg text-white flex items-center space-x-2">
          <span>Statistical Range Reference Table</span>
        </h3>
        <p className="text-xs text-slate-400">
          Min-Max, Mean ± Std Dev ranges extracted across 150 verified Fisher Iris botanical specimens.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-950/60">
                <th className="py-3 px-4">Species</th>
                <th className="py-3 px-4">Sepal Length (cm)</th>
                <th className="py-3 px-4">Sepal Width (cm)</th>
                <th className="py-3 px-4">Petal Length (cm)</th>
                <th className="py-3 px-4">Petal Width (cm)</th>
                <th className="py-3 px-4">Key Distinguishing Metric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {speciesKeys.map((spKey) => {
                const sp = SPECIES_INFO[spKey];
                const r = sp.ranges;
                return (
                  <tr key={spKey} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: sp.color }} />
                      <div>
                        <div>{sp.name}</div>
                        <div className="text-[10px] text-slate-400 italic font-normal">{sp.scientificName}</div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div><strong className="text-white">{r.sepalLength.min} – {r.sepalLength.max}</strong></div>
                      <div className="text-slate-400">μ = {r.sepalLength.mean} ± {r.sepalLength.stdDev}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div><strong className="text-white">{r.sepalWidth.min} – {r.sepalWidth.max}</strong></div>
                      <div className="text-slate-400">μ = {r.sepalWidth.mean} ± {r.sepalWidth.stdDev}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div><strong className="text-violet-300">{r.petalLength.min} – {r.petalLength.max}</strong></div>
                      <div className="text-slate-400">μ = {r.petalLength.mean} ± {r.petalLength.stdDev}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div><strong className="text-sky-300">{r.petalWidth.min} – {r.petalWidth.max}</strong></div>
                      <div className="text-slate-400">μ = {r.petalWidth.mean} ± {r.petalWidth.stdDev}</div>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-slate-300 max-w-xs">
                      {sp.keyFeatures[0]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
