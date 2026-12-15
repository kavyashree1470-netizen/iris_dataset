import React, { useState } from 'react';
import { motion } from 'motion/react';
import { NeuralWeights, IrisSpecies } from '../types';
import { SPECIES_INFO } from '../data/irisData';
import { runForwardPass } from '../utils/neuralNet';
import { Network, Brain, Sparkles, Info, Eye } from 'lucide-react';

interface LayerVisualizerProps {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  modelWeights: NeuralWeights;
}

export const LayerVisualizer: React.FC<LayerVisualizerProps> = ({
  sepalLength,
  sepalWidth,
  petalLength,
  petalWidth,
  modelWeights,
}) => {
  const [selectedNode, setSelectedNode] = useState<{ layer: 'input' | 'hidden' | 'output'; index: number } | null>(null);

  const trace = runForwardPass(sepalLength, sepalWidth, petalLength, petalWidth, modelWeights, 'relu');

  const inputLabels = ['Sepal Length', 'Sepal Width', 'Petal Length', 'Petal Width'];
  const hiddenSize = modelWeights.b1.length;
  const outputSpecies: IrisSpecies[] = ['setosa', 'versicolor', 'virginica'];

  // Dimensions for SVG Node Network
  const width = 800;
  const height = 440;

  const inputX = 100;
  const hiddenX = 400;
  const outputX = 700;

  const inputYCoords = inputLabels.map((_, i) => 80 + i * 90);
  const hiddenYCoords = Array.from({ length: hiddenSize }, (_, i) => 50 + i * (340 / (hiddenSize - 1 || 1)));
  const outputYCoords = [110, 220, 330];

  return (
    <div className="space-y-8">
      
      {/* Header Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <Network className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              Neural Network Architecture & Layer Visualizer
            </h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Real-time feedforward flow mapping from 4 botanical inputs to hidden layer neuron activations and final Softmax output probabilities.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 p-2 rounded-2xl border border-slate-800 text-xs font-mono">
          <span className="text-slate-400 font-bold px-1">Network Topology:</span>
          <span className="text-indigo-300 font-bold">4 Inputs</span>
          <span className="text-slate-600">→</span>
          <span className="text-violet-300 font-bold">{hiddenSize} Hidden</span>
          <span className="text-slate-600">→</span>
          <span className="text-emerald-300 font-bold">3 Softmax</span>
        </div>
      </div>

      {/* Main Graph Canvas */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        
        {/* Layer Titles */}
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400 px-6 mb-4">
          <div className="w-32 text-center text-indigo-400 bg-indigo-950/60 py-1.5 rounded-xl border border-indigo-900">
            Input Layer (4)
          </div>
          <div className="w-36 text-center text-violet-400 bg-violet-950/60 py-1.5 rounded-xl border border-violet-900">
            Hidden Layer ({hiddenSize})
          </div>
          <div className="w-36 text-center text-emerald-400 bg-emerald-950/60 py-1.5 rounded-xl border border-emerald-900">
            Output Softmax (3)
          </div>
        </div>

        {/* SVG Network Connections & Nodes */}
        <div className="relative overflow-x-auto no-scrollbar">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px]">
            <defs>
              <linearGradient id="flowGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Input to Hidden Layer Weights (W1) */}
            {inputYCoords.map((yIn, i) =>
              hiddenYCoords.map((yHid, j) => {
                const w = modelWeights.W1[i]?.[j] ?? 0;
                const absW = Math.min(6, Math.max(0.5, Math.abs(w) * 1.8));
                const isPos = w >= 0;
                const strokeColor = isPos ? '#10b981' : '#f43f5e'; // emerald for pos, rose for neg

                const isSelected =
                  (selectedNode?.layer === 'input' && selectedNode.index === i) ||
                  (selectedNode?.layer === 'hidden' && selectedNode.index === j);

                return (
                  <line
                    key={`w1-${i}-${j}`}
                    x1={inputX}
                    y1={yIn}
                    x2={hiddenX}
                    y2={yHid}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? absW + 1.5 : absW * 0.7}
                    strokeOpacity={isSelected ? 0.9 : 0.25}
                    className="transition-all duration-200"
                  />
                );
              })
            )}

            {/* Hidden to Output Layer Weights (W2) */}
            {hiddenYCoords.map((yHid, j) =>
              outputYCoords.map((yOut, k) => {
                const w = modelWeights.W2[j]?.[k] ?? 0;
                const absW = Math.min(6, Math.max(0.5, Math.abs(w) * 1.8));
                const isPos = w >= 0;
                const strokeColor = isPos ? '#10b981' : '#f43f5e';

                const isSelected =
                  (selectedNode?.layer === 'hidden' && selectedNode.index === j) ||
                  (selectedNode?.layer === 'output' && selectedNode.index === k);

                return (
                  <line
                    key={`w2-${j}-${k}`}
                    x1={hiddenX}
                    y1={yHid}
                    x2={outputX}
                    y2={yOut}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? absW + 1.5 : absW * 0.7}
                    strokeOpacity={isSelected ? 0.9 : 0.25}
                    className="transition-all duration-200"
                  />
                );
              })
            )}

            {/* Render Input Nodes */}
            {inputYCoords.map((y, i) => {
              const rawVal = trace.inputRaw[i];
              const normVal = trace.inputNormalized[i];
              const isSelected = selectedNode?.layer === 'input' && selectedNode.index === i;

              return (
                <g
                  key={`node-in-${i}`}
                  onClick={() => setSelectedNode({ layer: 'input', index: i })}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={inputX}
                    cy={y}
                    r={isSelected ? 24 : 20}
                    fill="#1e1b4b"
                    stroke={isSelected ? '#818cf8' : '#6366f1'}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all"
                  />
                  <text
                    x={inputX}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    className="pointer-events-none font-mono"
                  >
                    x{i}
                  </text>

                  {/* Value callout */}
                  <text
                    x={inputX - 32}
                    y={y + 4}
                    textAnchor="end"
                    fill="#a5b4fc"
                    fontSize="12"
                    fontWeight="bold"
                    className="font-mono"
                  >
                    {rawVal.toFixed(1)} cm
                  </text>
                  <text
                    x={inputX - 32}
                    y={y + 16}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    className="font-mono"
                  >
                    {inputLabels[i]}
                  </text>
                </g>
              );
            })}

            {/* Render Hidden Nodes */}
            {hiddenYCoords.map((y, j) => {
              const actVal = trace.hiddenA[j] ?? 0;
              const opacity = Math.min(1, Math.max(0.2, actVal * 0.6));
              const isSelected = selectedNode?.layer === 'hidden' && selectedNode.index === j;

              return (
                <g
                  key={`node-hid-${j}`}
                  onClick={() => setSelectedNode({ layer: 'hidden', index: j })}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={hiddenX}
                    cy={y}
                    r={isSelected ? 22 : 18}
                    fill="#2e1065"
                    stroke={isSelected ? '#c084fc' : '#a855f7'}
                    strokeWidth={isSelected ? 3 : 2}
                    fillOpacity={opacity}
                    className="transition-all"
                  />
                  <text
                    x={hiddenX}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="bold"
                    className="pointer-events-none font-mono"
                  >
                    h{j}
                  </text>

                  <text
                    x={hiddenX + 28}
                    y={y + 4}
                    textAnchor="start"
                    fill="#e9d5ff"
                    fontSize="11"
                    fontWeight="bold"
                    className="font-mono"
                  >
                    {actVal.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Render Output Nodes */}
            {outputYCoords.map((y, k) => {
              const spKey = outputSpecies[k];
              const sp = SPECIES_INFO[spKey];
              const prob = trace.outputSoftmax[k];
              const pct = (prob * 100).toFixed(1);
              const isWinner = spKey === trace.predictedSpecies;
              const isSelected = selectedNode?.layer === 'output' && selectedNode.index === k;

              return (
                <g
                  key={`node-out-${k}`}
                  onClick={() => setSelectedNode({ layer: 'output', index: k })}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={outputX}
                    cy={y}
                    r={isWinner ? 26 : 20}
                    fill={isWinner ? sp.color : '#064e3b'}
                    stroke={isWinner ? '#ffffff' : '#10b981'}
                    strokeWidth={isWinner ? 3.5 : 2}
                    className="transition-all"
                  />
                  <text
                    x={outputX}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    className="pointer-events-none font-mono"
                  >
                    {sp.name.split(' ')[1][0]}
                  </text>

                  {/* Output Label & Probability */}
                  <text
                    x={outputX + 34}
                    y={y - 4}
                    textAnchor="start"
                    fill="#ffffff"
                    fontSize="13"
                    fontWeight="bold"
                  >
                    {sp.name}
                  </text>
                  <text
                    x={outputX + 34}
                    y={y + 12}
                    textAnchor="start"
                    fill={isWinner ? '#34d399' : '#94a3b8'}
                    fontSize="12"
                    fontWeight="bold"
                    className="font-mono"
                  >
                    {pct}% confidence
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400 font-mono">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-1 bg-emerald-500 rounded-full" />
              <span>Positive Weight (+W)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-1 bg-rose-500 rounded-full" />
              <span>Negative Weight (-W)</span>
            </div>
          </div>

          <div className="text-slate-500">
            Click any node above to inspect its incoming mathematical formula & weight parameters.
          </div>
        </div>
      </div>

      {/* Selected Node Detailed Inspector */}
      {selectedNode && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Eye className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-lg text-white">
                Node Inspector:{' '}
                {selectedNode.layer === 'input'
                  ? `Input Node x${selectedNode.index} (${inputLabels[selectedNode.index]})`
                  : selectedNode.layer === 'hidden'
                  ? `Hidden Neuron h${selectedNode.index}`
                  : `Output Softmax Node (${SPECIES_INFO[outputSpecies[selectedNode.index]].name})`}
              </h3>
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg bg-slate-800"
            >
              Close
            </button>
          </div>

          {selectedNode.layer === 'hidden' && (
            <div className="space-y-3 font-mono text-xs">
              <p className="text-slate-300">
                Linear Sum equation for Hidden Neuron <strong className="text-violet-300">h{selectedNode.index}</strong>:
              </p>
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-slate-200 overflow-x-auto">
                z = ({modelWeights.b1[selectedNode.index]?.toFixed(2)} bias) +{' '}
                {inputLabels.map((lbl, i) => {
                  const w = modelWeights.W1[i][selectedNode.index];
                  const xNorm = trace.inputNormalized[i];
                  return (
                    <span key={i}>
                      ({w.toFixed(2)} × {xNorm.toFixed(2)}) {i < 3 ? '+ ' : ''}
                    </span>
                  );
                })}
              </div>
              <p className="text-slate-400">
                Weighted sum <strong className="text-white">z = {trace.hiddenZ[selectedNode.index]?.toFixed(4)}</strong> → Activation{' '}
                <strong className="text-emerald-400">a = ReLU(z) = {trace.hiddenA[selectedNode.index]?.toFixed(4)}</strong>
              </p>
            </div>
          )}

          {selectedNode.layer === 'output' && (
            <div className="space-y-3 font-mono text-xs">
              <p className="text-slate-300">
                Output logit computation for <strong className="text-emerald-300">{SPECIES_INFO[outputSpecies[selectedNode.index]].name}</strong>:
              </p>
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-slate-200 overflow-x-auto">
                z_output = ({modelWeights.b2[selectedNode.index]?.toFixed(2)} bias) +{' '}
                {Array.from({ length: hiddenSize }).map((_, j) => {
                  const w = modelWeights.W2[j][selectedNode.index];
                  const aHid = trace.hiddenA[j];
                  return (
                    <span key={j}>
                      ({w.toFixed(2)} × {aHid.toFixed(2)}) {j < hiddenSize - 1 ? '+ ' : ''}
                    </span>
                  );
                })}
              </div>
              <p className="text-slate-400">
                Logit <strong className="text-white">z = {trace.outputZ[selectedNode.index]?.toFixed(4)}</strong> → Softmax Probability{' '}
                <strong className="text-emerald-400">P = {(trace.outputSoftmax[selectedNode.index] * 100).toFixed(2)}%</strong>
              </p>
            </div>
          )}

          {selectedNode.layer === 'input' && (
            <div className="space-y-2 text-xs">
              <p className="text-slate-300">
                Raw input value: <strong className="text-indigo-300">{trace.inputRaw[selectedNode.index]} cm</strong>
              </p>
              <p className="text-slate-400">
                Normalized Z-score value: <strong className="text-white">{trace.inputNormalized[selectedNode.index].toFixed(4)}</strong>
              </p>
            </div>
          )}
        </motion.div>
      )}

    </div>
  );
};
