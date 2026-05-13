/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ChevronRight, Hash, Compass, ArrowRight, RotateCcw } from 'lucide-react';
import { Problem, Step, TrigRatios, ProblemType } from '../types';
import { BlockMath } from 'react-katex';


interface StepItemProps {
  step: Step;
  index: number;
  isVisible: boolean;
}

const StepItem: React.FC<StepItemProps> = ({ step, index, isVisible }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`p-6 rounded-2xl border-2 transition-all duration-500 ${isVisible ? 'bg-white border-blue-200 shadow-md ring-1 ring-blue-50' : 'bg-gray-50 border-gray-100 opacity-50 grayscale'}`}
    >
      <div className="flex items-start gap-5">
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-500 ${isVisible ? 'bg-blue-600 text-white shadow-lg shadow-blue-100 rotate-0' : 'bg-gray-200 text-gray-400 rotate-[-10deg]'}`}>
          {index + 1}
        </div>
        <div className="flex-1 overflow-hidden">
          <h4 className={`text-lg font-bold mb-1.5 transition-colors ${isVisible ? 'text-gray-900' : 'text-gray-400'}`}>{step.title}</h4>
          <p className={`text-sm leading-relaxed transition-colors ${isVisible ? 'text-gray-600' : 'text-gray-300'}`}>{step.content}</p>
          <AnimatePresence mode="wait">
            {isVisible && step.math && (
              <motion.div 
                key="math-content"
                initial={{ height: 0, opacity: 0, y: 10 }}
                animate={{ height: 'auto', opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mt-4 overflow-x-auto"
              >
                <div className="p-4 bg-blue-50/50 rounded-xl text-blue-900 border border-blue-100 shadow-inner">
                  <BlockMath math={step.math} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

const QuadrantVisual: React.FC<{ problem: Problem }> = ({ problem }) => {
  let activeQuadrant = 0;
  let point = { x: 0, y: 0 };

  if (problem.type === ProblemType.POINT_ON_CIRCLE) {
    const { x, y } = problem.givenData;
    const max = Math.max(Math.abs(x), Math.abs(y), 1);
    point = { x: (x / max) * 40, y: -(y / max) * 40 }; // Flip y for SVG
    if (x > 0 && y > 0) activeQuadrant = 1;
    else if (x < 0 && y > 0) activeQuadrant = 2;
    else if (x < 0 && y < 0) activeQuadrant = 3;
    else if (x > 0 && y < 0) activeQuadrant = 4;
  } else {
    const quad = problem.givenData.quadrant;
    if (quad === 'I') activeQuadrant = 1;
    else if (quad === 'II') activeQuadrant = 2;
    else if (quad === 'III') activeQuadrant = 3;
    else if (quad === 'IV') activeQuadrant = 4;
  }

  return (
    <div className="flex justify-center my-6">
      <div className="relative w-48 h-48 bg-white border border-gray-100 rounded-xl flex items-center justify-center">
        <svg width="160" height="160" viewBox="-50 -50 100 100" className="overflow-visible">
          {/* Axes */}
          <line x1="-50" y1="0" x2="50" y2="0" stroke="#e5e7eb" strokeWidth="1" />
          <line x1="0" y1="-50" x2="0" y2="50" stroke="#e5e7eb" strokeWidth="1" />
          
          {/* Quadrant Highlights */}
          <rect x="0" y="-50" width="50" height="50" fill={activeQuadrant === 1 ? "#dbeafe" : "transparent"} />
          <rect x="-50" y="-50" width="50" height="50" fill={activeQuadrant === 2 ? "#dbeafe" : "transparent"} />
          <rect x="-50" y="0" width="50" height="50" fill={activeQuadrant === 3 ? "#dbeafe" : "transparent"} />
          <rect x="0" y="0" width="50" height="50" fill={activeQuadrant === 4 ? "#dbeafe" : "transparent"} />

          {/* Unit Circle */}
          <circle cx="0" cy="0" r="40" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2 2" />

          {/* Point/Angle Indicator */}
          {problem.type === ProblemType.POINT_ON_CIRCLE ? (
            <>
              <line x1="0" y1="0" x2={point.x} y2={point.y} stroke="#2563eb" strokeWidth="2" />
              <circle cx={point.x} cy={point.y} r="3" fill="#2563eb" />
            </>
          ) : (
            <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                d={`M 0 0 L ${activeQuadrant === 1 || activeQuadrant === 4 ? 30 : -30} ${activeQuadrant === 1 || activeQuadrant === 2 ? -30 : 30}`}
                stroke="#2563eb"
                strokeWidth="2"
            />
          )}

          {/* Quadrant Labels */}
          <text x="35" y="-35" fontSize="8" className="fill-gray-400 font-bold">Q I</text>
          <text x="-45" y="-35" fontSize="8" className="fill-gray-400 font-bold">Q II</text>
          <text x="-45" y="45" fontSize="8" className="fill-gray-400 font-bold">Q III</text>
          <text x="35" y="45" fontSize="8" className="fill-gray-400 font-bold">Q IV</text>
        </svg>
      </div>
    </div>
  );
};

interface RatiosGridProps {
  ratios: TrigRatios;
  isVisible: boolean;
}

const RatiosGrid: React.FC<RatiosGridProps> = ({ ratios, isVisible }) => {
  const entries = Object.entries(ratios);
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      <AnimatePresence>
        {entries.map(([key, value], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0.2, scale: 0.9 }}
            transition={{ delay: isVisible ? idx * 0.05 : 0 }}
            className={`p-3 rounded-lg border text-center transition-colors ${
              isVisible ? 'bg-white border-green-200 shadow-sm' : 'bg-gray-50 border-gray-100 grayscale opacity-40'
            }`}
          >
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{key} θ</div>
            <div className="font-mono text-lg font-semibold text-blue-700">
              {isVisible ? value : '??'}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const ProblemView: React.FC<{ problem: Problem }> = ({ problem }) => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const totalSteps = problem.steps.length;
  const isComplete = currentStep >= totalSteps;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const reset = () => {
    setCurrentStep(0);
  };

  React.useEffect(() => {
    reset();
  }, [problem]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Problem Header */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Compass className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-100">
              Section {problem.type === ProblemType.POINT_ON_CIRCLE ? '8' : '9'}
            </span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">{problem.givenText}</h2>
          <p className="text-gray-500 font-medium">Solve for all six trigonometric functions step-by-step.</p>
        </div>
        
        <QuadrantVisual problem={problem} />
      </div>

      {/* Steps Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Hash className="w-4 h-4" />
            Solution Steps
          </h3>
          <div className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {Math.min(currentStep, totalSteps)} / {totalSteps}
          </div>
        </div>

        <div className="space-y-3">
          {problem.steps.map((step, idx) => (
            <StepItem key={idx} step={step} index={idx} isVisible={currentStep > idx} />
          ))}
        </div>

        <div className="pt-4 flex gap-3">
          {!isComplete ? (
            <button
              onClick={nextStep}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-xl shadow-blue-200 active:scale-[0.98] flex items-center justify-center gap-3 group"
            >
              <Eye className="w-6 h-6 group-hover:scale-110 transition-transform" />
              Reveal Next Step
            </button>
          ) : (
            <div className="flex-1 bg-green-600 text-white rounded-2xl p-5 flex items-center justify-center gap-3 font-bold shadow-xl shadow-green-100">
              <ChevronRight className="w-6 h-6" />
              Solution Complete
            </div>
          )}
          <button
            onClick={reset}
            className="p-5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-400 rounded-2xl transition-all shadow-sm group"
            title="Reset steps"
          >
            <RotateCcw className="w-6 h-6 group-hover:rotate-[-45deg] transition-transform" />
          </button>
        </div>
      </div>

      {/* Results Section */}
      <motion.div 
        animate={isComplete ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 0 }}
        className={`p-8 rounded-3xl border transition-all duration-500 ${isComplete ? 'bg-white border-green-200 shadow-lg' : 'bg-gray-100/50 border-gray-200 grayscale'}`}
      >
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
          <ArrowRight className="w-5 h-5 text-green-600" />
          Final Ratios
        </h3>
        <RatiosGrid ratios={problem.ratios} isVisible={isComplete} />
      </motion.div>
    </div>
  );
};
