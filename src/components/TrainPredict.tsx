import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  RotateCcw, 
  Play, 
  CheckCircle2, 
  Info, 
  Sliders, 
  Brain, 
  BarChart3, 
  Flower2, 
  TrendingUp,
  Award,
  Zap
} from 'lucide-react';
import { IrisSpecies, ModelHyperparams, EpochLog, NeuralWeights } from '../types';
import { SPECIES_INFO, DATASET_FEATURE_BOUNDS } from '../data/irisData';
import { runForwardPass, trainNeuralNetwork, PRETRAINED_WEIGHTS_6 } from '../utils/neuralNet';
import { RangeComparison } from './RangeComparison';

interface TrainPredictProps {
  sepalLength: number;
  setSepalLength: (val: number) => void;
  sepalWidth: number;
  setSepalWidth: (val: number) => void;
  petalLength: number;
  setPetalLength: (val: number) => void;
  petalWidth: number;
  setPetalWidth: (val: number) => void;
  modelWeights: NeuralWeights;
  setModelWeights: (w: NeuralWeights) => void;
  onNavigateToTab?: (tab: 'math' | 'layers' | 'ranges') => void;
}

export const TrainPredict: React.FC<TrainPredictProps> = ({
  sepalLength,
  setSepalLength,
  sepalWidth,
  setSepalWidth,
  petalLength,
  setPetalLength,
  petalWidth,
  setPetalWidth,
  modelWeights,
  setModelWeights,
  onNavigateToTab
}) => {
  // Training state
  const [isTraining, setIsTraining] = useState(false);
  const [trainingLogs, setTrainingLogs] = useState<EpochLog[]>([]);
  const [hyperparams, setHyperparams] = useState<ModelHyperparams>({
    learningRate: 0.05,
    hiddenSize: 6,
    epochs: 100,
    activation: 'relu'
  });

  // Calculate live forward pass prediction
  const trace = runForwardPass(sepalLength, sepalWidth, petalLength, petalWidth, modelWeights, hyperparams.activation);
  const predictedInfo = SPECIES_INFO[trace.predictedSpecies];

  // Train function
  const handleTrain = async () => {
    setIsTraining(true);
    setTrainingLogs([]);

    try {
      const finalWeights = await trainNeuralNetwork(hyperparams, (log, currentW) => {
        setTrainingLogs((prev) => [...prev, log]);
        setModelWeights(currentW);
      });
      setModelWeights(finalWeights);
    } catch (err) {
      console.error('Training error:', err);
    } finally {
      setIsTraining(false);
    }
  };

  const handleResetWeights = () => {
    setModelWeights(PRETRAINED_WEIGHTS_6);
    setTrainingLogs([]);
  };

  // Quick preset loader
  const applyPreset = (sl: number, sw: number, pl: number, pw: number) => {
    setSepalLength(sl);
    setSepalWidth(sw);
    setPetalLength(pl);
    setPetalWidth(pw);
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner / Hero Summary */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Real-Time Neural Inference & Confidence Breakdown</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Iris Flower Species Classifier
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Adjust botanical measurements below to instantly classify the flower into <strong className="text-violet-400">Iris Setosa</strong>, <strong className="text-sky-400">Iris Versicolor</strong>, or <strong className="text-amber-400">Iris Virginica</strong> with live confidence percentages and progress bars.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap gap-2 items-center bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block w-full mb-1">
              Sample Presets:
            </span>
            <button
              id="preset-setosa"
              onClick={() => applyPreset(5.1, 3.5, 1.4, 0.2)}
              className="px-3 py-1.5 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 text-xs font-semibold border border-violet-500/30 transition flex items-center space-x-1.5"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Setosa</span>
            </button>
            <button
              id="preset-versicolor"
              onClick={() => applyPreset(6.0, 2.7, 5.1, 1.6)}
              className="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-semibold border border-sky-500/30 transition flex items-center space-x-1.5"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Versicolor</span>
            </button>
            <button
              id="preset-virginica"
              onClick={() => applyPreset(6.5, 3.0, 5.8, 2.2)}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold border border-amber-500/30 transition flex items-center space-x-1.5"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Virginica</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls vs Prediction Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Feature Controls Sliders (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-md space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <h2 className="font-bold text-lg text-white">Botanical Inputs</h2>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">
                4 Features
              </span>
            </div>

            {/* Sliders List */}
            <div className="space-y-5">
              
              {/* Sepal Length */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="slider-sepal-length" className="font-semibold text-slate-200">
                    Sepal Length
                  </label>
                  <span className="font-mono font-bold text-indigo-300 bg-indigo-950/80 px-2.5 py-0.5 rounded-md border border-indigo-800">
                    {sepalLength.toFixed(1)} cm
                  </span>
                </div>
                <input
                  id="slider-sepal-length"
                  type="range"
                  min={DATASET_FEATURE_BOUNDS.sepalLength.min}
                  max={DATASET_FEATURE_BOUNDS.sepalLength.max}
                  step={DATASET_FEATURE_BOUNDS.sepalLength.step}
                  value={sepalLength}
                  onChange={(e) => setSepalLength(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>4.0 cm</span>
                  <span>Typical: 4.3 – 7.9 cm</span>
                  <span>8.0 cm</span>
                </div>
              </div>

              {/* Sepal Width */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="slider-sepal-width" className="font-semibold text-slate-200">
                    Sepal Width
                  </label>
                  <span className="font-mono font-bold text-indigo-300 bg-indigo-950/80 px-2.5 py-0.5 rounded-md border border-indigo-800">
                    {sepalWidth.toFixed(1)} cm
                  </span>
                </div>
                <input
                  id="slider-sepal-width"
                  type="range"
                  min={DATASET_FEATURE_BOUNDS.sepalWidth.min}
                  max={DATASET_FEATURE_BOUNDS.sepalWidth.max}
                  step={DATASET_FEATURE_BOUNDS.sepalWidth.step}
                  value={sepalWidth}
                  onChange={(e) => setSepalWidth(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>2.0 cm</span>
                  <span>Typical: 2.0 – 4.4 cm</span>
                  <span>4.5 cm</span>
                </div>
              </div>

              {/* Petal Length */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="slider-petal-length" className="font-semibold text-slate-200">
                    Petal Length
                  </label>
                  <span className="font-mono font-bold text-violet-300 bg-violet-950/80 px-2.5 py-0.5 rounded-md border border-violet-800">
                    {petalLength.toFixed(1)} cm
                  </span>
                </div>
                <input
                  id="slider-petal-length"
                  type="range"
                  min={DATASET_FEATURE_BOUNDS.petalLength.min}
                  max={DATASET_FEATURE_BOUNDS.petalLength.max}
                  step={DATASET_FEATURE_BOUNDS.petalLength.step}
                  value={petalLength}
                  onChange={(e) => setPetalLength(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>1.0 cm</span>
                  <span>Key separator (&lt;2.0 = Setosa)</span>
                  <span>7.0 cm</span>
                </div>
              </div>

              {/* Petal Width */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="slider-petal-width" className="font-semibold text-slate-200">
                    Petal Width
                  </label>
                  <span className="font-mono font-bold text-sky-300 bg-sky-950/80 px-2.5 py-0.5 rounded-md border border-sky-800">
                    {petalWidth.toFixed(1)} cm
                  </span>
                </div>
                <input
                  id="slider-petal-width"
                  type="range"
                  min={DATASET_FEATURE_BOUNDS.petalWidth.min}
                  max={DATASET_FEATURE_BOUNDS.petalWidth.max}
                  step={DATASET_FEATURE_BOUNDS.petalWidth.step}
                  value={petalWidth}
                  onChange={(e) => setPetalWidth(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>0.1 cm</span>
                  <span>Typical: 0.1 – 2.5 cm</span>
                  <span>2.5 cm</span>
                </div>
              </div>

            </div>

            {/* Feature Ratios Note */}
            <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 space-y-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Derived Dimensions:</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-slate-900/80 p-2 rounded-xl text-slate-300 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Petal Ratio (L/W)</span>
                  <span className="text-white font-bold">
                    {petalWidth > 0 ? (petalLength / petalWidth).toFixed(2) : 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded-xl text-slate-300 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Sepal Area (L×W)</span>
                  <span className="text-white font-bold">
                    {(sepalLength * sepalWidth).toFixed(1)} cm²
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Category Result & Confidence Progress Bars (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Category Result Card */}
          <motion.div
            key={predictedInfo.id}
            initial={{ scale: 0.98, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className={`bg-slate-900/95 border-2 ${predictedInfo.borderColor} rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden`}
          >
            {/* Background Glow */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: predictedInfo.color }}
            />

            <div className="flex items-start justify-between flex-wrap gap-4 relative z-10">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Predicted Classification
                  </span>
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 tracking-tight flex items-center space-x-3">
                  <span>{predictedInfo.name}</span>
                </h2>
                <p className="text-xs italic text-slate-400 font-serif">
                  {predictedInfo.scientificName}
                </p>
              </div>

              {/* Class Badge */}
              <div className={`px-4 py-2 rounded-2xl border font-bold text-sm shadow-md ${predictedInfo.badgeBg} flex items-center space-x-2`}>
                <Flower2 className="w-5 h-5" />
                <span>Winner: {predictedInfo.name}</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed relative z-10">
              {predictedInfo.description}
            </p>

            {/* Key Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs relative z-10">
              {predictedInfo.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Visual Progress Bar for Each Confidence Score */}
            <div className="border-t border-slate-800 pt-6 space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-200 text-base flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-indigo-400" />
                  <span>Confidence Score Breakdown</span>
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  Softmax Normalized
                </span>
              </div>

              <div className="space-y-3.5">
                {trace.confidences.map((conf) => {
                  const isTop = conf.isPredicted;

                  return (
                    <div key={conf.species} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <span
                            className="w-3 h-3 rounded-full inline-block shadow-sm"
                            style={{ backgroundColor: conf.color }}
                          />
                          <span className={isTop ? 'font-bold text-white text-base' : 'text-slate-300'}>
                            {conf.displayName}
                          </span>
                          {isTop && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase tracking-wider">
                              Top Match
                            </span>
                          )}
                        </div>

                        <span className="font-mono font-bold text-slate-100">
                          {conf.percentage.toFixed(1)}%
                        </span>
                      </div>

                      {/* Visual Progress Bar */}
                      <div className="h-4 bg-slate-800/90 rounded-xl overflow-hidden p-0.5 border border-slate-700/60 relative">
                        <motion.div
                          className={`h-full rounded-lg ${conf.progressBarColor}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(1.5, conf.percentage)}%` }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          style={{
                            backgroundColor: conf.color
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
              {onNavigateToTab && (
                <button
                  onClick={() => onNavigateToTab('layers')}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center justify-center space-x-2"
                >
                  <Brain className="w-4 h-4 text-indigo-400" />
                  <span>Inspect Layer Visualizer</span>
                </button>
              )}
            </div>

          </motion.div>

        </div>
      </div>

      {/* Embedded Range Comparison Section */}
      <div className="pt-4 border-t border-slate-800">
        <RangeComparison
          sepalLength={sepalLength}
          sepalWidth={sepalWidth}
          petalLength={petalLength}
          petalWidth={petalWidth}
          predictedSpecies={trace.predictedSpecies}
          onSelectPreset={applyPreset}
        />
      </div>

      {/* Model Training Panel */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-lg text-white">Neural Network Training Lab</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Train the 2-layer neural network directly on the 150 Iris samples using gradient descent.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleResetWeights}
              disabled={isTraining}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition flex items-center space-x-1.5 disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Weights</span>
            </button>

            <button
              id="btn-start-training"
              onClick={handleTrain}
              disabled={isTraining}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2 disabled:opacity-50"
            >
              {isTraining ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Training Model...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Train Neural Net</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hyperparams Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          
          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 block">Learning Rate</label>
            <select
              value={hyperparams.learningRate}
              onChange={(e) => setHyperparams({ ...hyperparams, learningRate: parseFloat(e.target.value) })}
              disabled={isTraining}
              className="w-full bg-slate-900 text-white text-xs font-mono font-bold rounded-lg p-2 border border-slate-700 focus:outline-none"
            >
              <option value="0.005">0.005 (Slow)</option>
              <option value="0.01">0.01 (Balanced)</option>
              <option value="0.05">0.05 (Standard)</option>
              <option value="0.1">0.10 (Fast)</option>
            </select>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 block">Hidden Neurons</label>
            <select
              value={hyperparams.hiddenSize}
              onChange={(e) => setHyperparams({ ...hyperparams, hiddenSize: parseInt(e.target.value, 10) })}
              disabled={isTraining}
              className="w-full bg-slate-900 text-white text-xs font-mono font-bold rounded-lg p-2 border border-slate-700 focus:outline-none"
            >
              <option value="4">4 Neurons</option>
              <option value="6">6 Neurons (Default)</option>
              <option value="8">8 Neurons</option>
              <option value="12">12 Neurons</option>
            </select>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 block">Epochs</label>
            <select
              value={hyperparams.epochs}
              onChange={(e) => setHyperparams({ ...hyperparams, epochs: parseInt(e.target.value, 10) })}
              disabled={isTraining}
              className="w-full bg-slate-900 text-white text-xs font-mono font-bold rounded-lg p-2 border border-slate-700 focus:outline-none"
            >
              <option value="30">30 Epochs</option>
              <option value="50">50 Epochs</option>
              <option value="100">100 Epochs</option>
              <option value="200">200 Epochs</option>
            </select>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <label className="text-[11px] font-semibold text-slate-400 block">Activation</label>
            <select
              value={hyperparams.activation}
              onChange={(e) => setHyperparams({ ...hyperparams, activation: e.target.value as 'relu' | 'sigmoid' | 'tanh' })}
              disabled={isTraining}
              className="w-full bg-slate-900 text-white text-xs font-mono font-bold rounded-lg p-2 border border-slate-700 focus:outline-none"
            >
              <option value="relu">ReLU</option>
              <option value="sigmoid">Sigmoid</option>
              <option value="tanh">Tanh</option>
            </select>
          </div>

        </div>

        {/* Live Training Logs & Loss Curve */}
        {trainingLogs.length > 0 && (
          <div className="bg-slate-950/90 rounded-2xl p-4 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200 flex items-center space-x-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Training Progress Curve</span>
              </span>
              <span className="font-mono text-slate-400">
                Latest Accuracy: <strong className="text-emerald-400">{trainingLogs[trainingLogs.length - 1]?.accuracy}%</strong> | Loss: <strong className="text-indigo-400">{trainingLogs[trainingLogs.length - 1]?.loss}</strong>
              </span>
            </div>

            {/* Sparkline Loss Bar */}
            <div className="h-20 flex items-end space-x-1 bg-slate-900 p-2 rounded-xl border border-slate-800 overflow-x-auto">
              {trainingLogs.map((log) => {
                const maxLoss = Math.max(...trainingLogs.map((l) => l.loss), 1.5);
                const barHeight = Math.max(5, (log.loss / maxLoss) * 100);
                return (
                  <div
                    key={log.epoch}
                    className="flex-1 bg-indigo-500/80 hover:bg-indigo-400 rounded-t min-w-[3px] transition-all relative group"
                    style={{ height: `${barHeight}%` }}
                  >
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-950 text-white text-[10px] px-2 py-1 rounded border border-slate-700 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20 font-mono">
                      Epoch {log.epoch}: Loss {log.loss}, Acc {log.accuracy}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
