import React from 'react';
import { NeuralWeights, IrisSpecies } from '../types';
import { SPECIES_INFO } from '../data/irisData';
import { runForwardPass, FEATURE_STATS } from '../utils/neuralNet';
import { Calculator, Sparkles, CheckCircle2, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface MathFormulasProps {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  modelWeights: NeuralWeights;
}

export const MathFormulas: React.FC<MathFormulasProps> = ({
  sepalLength,
  sepalWidth,
  petalLength,
  petalWidth,
  modelWeights
}) => {
  const trace = runForwardPass(sepalLength, sepalWidth, petalLength, petalWidth, modelWeights, 'relu');

  const speciesList: IrisSpecies[] = ['setosa', 'versicolor', 'virginica'];

  // Calculate Softmax step details
  const logits = trace.outputZ;
  const maxLogit = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - maxLogit));
  const sumExp = exps.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              Mathematical Foundations & Formulas
            </h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Exact mathematical equations governing neural network feature normalization, linear combinations, ReLU non-linearities, and Softmax probability distribution.
          </p>
        </div>

        <div className="bg-indigo-950/80 px-4 py-2 rounded-2xl border border-indigo-500/40 text-xs text-indigo-200 font-mono flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Live Numerical Walkthrough Active</span>
        </div>
      </div>

      {/* Formulas Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 1. Feature Normalization */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold text-base">
            <span className="w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center text-xs">1</span>
            <h3>Feature Standardization (Z-score)</h3>
          </div>
          <p className="text-slate-400 text-xs">
            Centers inputs around zero mean (μ) with unit standard deviation (σ) to equalize feature scale importance:
          </p>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono text-base text-slate-100 shadow-inner">
            z_i = (x_i - μ_i) / σ_i
          </div>
        </div>

        {/* 2. Linear Layer Transformation */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-violet-400 font-bold text-base">
            <span className="w-6 h-6 rounded-lg bg-violet-500/20 flex items-center justify-center text-xs">2</span>
            <h3>Linear Matrix Transformation</h3>
          </div>
          <p className="text-slate-400 text-xs">
            Computes the weighted dot product of inputs plus layer bias vector b:
          </p>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono text-base text-slate-100 shadow-inner">
            z^(l) = W^(l) · a^(l-1) + b^(l)
          </div>
        </div>

        {/* 3. Activation Function (ReLU) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-sky-400 font-bold text-base">
            <span className="w-6 h-6 rounded-lg bg-sky-500/20 flex items-center justify-center text-xs">3</span>
            <h3>Rectified Linear Unit (ReLU)</h3>
          </div>
          <p className="text-slate-400 text-xs">
            Introduces non-linearity, zeroing negative activations while preserving positive values:
          </p>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono text-base text-slate-100 shadow-inner">
            a_j = max(0, z_j)
          </div>
        </div>

        {/* 4. Softmax Function */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-base">
            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-xs">4</span>
            <h3>Softmax Probability Normalization</h3>
          </div>
          <p className="text-slate-400 text-xs">
            Converts raw output logits z_k into a valid multi-class probability distribution summing to 1.0 (100%):
          </p>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono text-base text-slate-100 shadow-inner">
            P(y = k | x) = e^(z_k) / Σ_(j=1..3) e^(z_j)
          </div>
        </div>

      </div>

      {/* Live Step-by-Step Numerical Trace for Current Input */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-lg text-white flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              <span>Live Numerical Forward Pass Execution</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Step-by-step calculated values generated from your current slider inputs.
            </p>
          </div>

          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1.5 rounded-xl border border-emerald-800">
            Winner: {SPECIES_INFO[trace.predictedSpecies].name}
          </span>
        </div>

        {/* Step 1: Normalization Table */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-indigo-300 flex items-center space-x-2">
            <ArrowRight className="w-4 h-4 text-indigo-400" />
            <span>Step 1: Input Feature Normalization</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Sepal Length</span>
              <span className="text-slate-300">Raw: {trace.inputRaw[0]} cm</span>
              <span className="text-indigo-300 font-bold block mt-1">
                Z = ({trace.inputRaw[0]} - {FEATURE_STATS.sepalLength.mean}) / {FEATURE_STATS.sepalLength.std} = {trace.inputNormalized[0].toFixed(3)}
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Sepal Width</span>
              <span className="text-slate-300">Raw: {trace.inputRaw[1]} cm</span>
              <span className="text-indigo-300 font-bold block mt-1">
                Z = ({trace.inputRaw[1]} - {FEATURE_STATS.sepalWidth.mean}) / {FEATURE_STATS.sepalWidth.std} = {trace.inputNormalized[1].toFixed(3)}
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Petal Length</span>
              <span className="text-slate-300">Raw: {trace.inputRaw[2]} cm</span>
              <span className="text-violet-300 font-bold block mt-1">
                Z = ({trace.inputRaw[2]} - {FEATURE_STATS.petalLength.mean}) / {FEATURE_STATS.petalLength.std} = {trace.inputNormalized[2].toFixed(3)}
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Petal Width</span>
              <span className="text-slate-300">Raw: {trace.inputRaw[3]} cm</span>
              <span className="text-sky-300 font-bold block mt-1">
                Z = ({trace.inputRaw[3]} - {FEATURE_STATS.petalWidth.mean}) / {FEATURE_STATS.petalWidth.std} = {trace.inputNormalized[3].toFixed(3)}
              </span>
            </div>
          </div>
        </div>

        {/* Step 2: Hidden Layer Activations */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-violet-300 flex items-center space-x-2">
            <ArrowRight className="w-4 h-4 text-violet-400" />
            <span>Step 2: Hidden Neurons (Linear Z → ReLU Activation)</span>
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-mono">
            {trace.hiddenA.map((act, j) => {
              const rawZ = trace.hiddenZ[j];
              return (
                <div key={j} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block">Neuron h{j}</span>
                  <span className="text-slate-400 text-[11px] block">z = {rawZ.toFixed(2)}</span>
                  <span className="text-violet-300 font-bold block text-sm mt-0.5">
                    a = {act.toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Softmax Numerators & Denominator */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-emerald-300 flex items-center space-x-2">
            <ArrowRight className="w-4 h-4 text-emerald-400" />
            <span>Step 3: Softmax Probabilities & Output Confidence</span>
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 font-mono bg-slate-950 rounded-xl border border-slate-800">
              <thead className="border-b border-slate-800 text-slate-400 font-semibold uppercase">
                <tr>
                  <th className="p-3">Species</th>
                  <th className="p-3">Raw Logit (z_k)</th>
                  <th className="p-3">Exponentials e^(z_k - max)</th>
                  <th className="p-3">Softmax Probability</th>
                  <th className="p-3">Confidence %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {speciesList.map((spKey, idx) => {
                  const sp = SPECIES_INFO[spKey];
                  const prob = trace.outputSoftmax[idx];
                  const isWinner = spKey === trace.predictedSpecies;

                  return (
                    <tr key={spKey} className={isWinner ? 'bg-emerald-950/30' : ''}>
                      <td className="p-3 font-bold text-white flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sp.color }} />
                        <span>{sp.name}</span>
                      </td>
                      <td className="p-3">{logits[idx].toFixed(4)}</td>
                      <td className="p-3">{exps[idx].toFixed(4)}</td>
                      <td className="p-3 font-bold">{prob.toFixed(4)}</td>
                      <td className="p-3 font-bold text-emerald-400">
                        {(prob * 100).toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-slate-500 font-mono">
            Denominator sum Σ e^(z_j) = {sumExp.toFixed(4)}. Each probability P_k = e^(z_k) / Σ e^(z_j).
          </p>
        </div>

      </div>

    </div>
  );
};
