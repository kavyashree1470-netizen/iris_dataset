import React, { useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { TrainPredict } from './components/TrainPredict';
import { DatasetBrowser } from './components/DatasetBrowser';
import { LayerVisualizer } from './components/LayerVisualizer';
import { MathFormulas } from './components/MathFormulas';
import { RangeComparison } from './components/RangeComparison';
import { PRETRAINED_WEIGHTS_6 } from './utils/neuralNet';
import { NeuralWeights } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('predict');

  // Input state sliders
  const [sepalLength, setSepalLength] = useState<number>(5.1);
  const [sepalWidth, setSepalWidth] = useState<number>(3.5);
  const [petalLength, setPetalLength] = useState<number>(1.4);
  const [petalWidth, setPetalWidth] = useState<number>(0.2);

  // Model Weights
  const [modelWeights, setModelWeights] = useState<NeuralWeights>(PRETRAINED_WEIGHTS_6);

  // Helper when sample is selected from Dataset Browser or Range Presets
  const handleSelectSample = (sl: number, sw: number, pl: number, pw: number) => {
    setSepalLength(sl);
    setSepalWidth(sw);
    setPetalLength(pl);
    setPetalWidth(pw);
    setActiveTab('predict');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white flex flex-col">
      
      {/* Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'predict' && (
          <TrainPredict
            sepalLength={sepalLength}
            setSepalLength={setSepalLength}
            sepalWidth={sepalWidth}
            setSepalWidth={setSepalWidth}
            petalLength={petalLength}
            setPetalLength={setPetalLength}
            petalWidth={petalWidth}
            setPetalWidth={setPetalWidth}
            modelWeights={modelWeights}
            setModelWeights={setModelWeights}
            onNavigateToTab={(tab) => setActiveTab(tab as ActiveTab)}
          />
        )}

        {activeTab === 'ranges' && (
          <div className="space-y-6">
            <RangeComparison
              sepalLength={sepalLength}
              sepalWidth={sepalWidth}
              petalLength={petalLength}
              petalWidth={petalWidth}
              onSelectPreset={handleSelectSample}
            />
          </div>
        )}

        {activeTab === 'dataset' && (
          <DatasetBrowser onSelectSample={handleSelectSample} />
        )}

        {activeTab === 'layers' && (
          <LayerVisualizer
            sepalLength={sepalLength}
            sepalWidth={sepalWidth}
            petalLength={petalLength}
            petalWidth={petalWidth}
            modelWeights={modelWeights}
          />
        )}

        {activeTab === 'math' && (
          <MathFormulas
            sepalLength={sepalLength}
            sepalWidth={sepalWidth}
            petalLength={petalLength}
            petalWidth={petalWidth}
            modelWeights={modelWeights}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500 font-mono mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            Iris Neural Net Classifier • Fisher (1936) Dataset Machine Learning Model
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <span>Iris Setosa</span>
            <span>•</span>
            <span>Iris Versicolor</span>
            <span>•</span>
            <span>Iris Virginica</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
