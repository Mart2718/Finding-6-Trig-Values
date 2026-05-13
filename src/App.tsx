/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Library, LayoutGrid, BookOpen } from 'lucide-react';
import { problems } from './data';
import { ProblemView } from './components/ProblemView';
import { ProblemType } from './types';

export default function App() {
  const [selectedProblemId, setSelectedProblemId] = React.useState(problems[0].id);
  const selectedProblem = problems.find(p => p.id === selectedProblemId) || problems[0];

  const sec8Problems = problems.filter(p => p.type === ProblemType.POINT_ON_CIRCLE);
  const sec9Problems = problems.filter(p => p.type === ProblemType.VALUE_AND_QUADRANT);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar / Navigation */}
      <aside className="w-full md:w-80 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-6 md:h-screen overflow-y-auto z-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Library className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-tight">
              Trigonometry <br /> Basics
            </h1>
          </div>
          <p className="text-sm text-gray-500">Lesson 11: Guided Practice</p>
        </div>

        <nav className="space-y-8">
          <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <LayoutGrid className="w-3 h-3" />
              Section 8: Points
            </h2>
            <div className="space-y-2">
              {sec8Problems.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProblemId(p.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all text-sm font-medium border ${
                    selectedProblemId === p.id
                      ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm'
                      : 'border-transparent text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>Example {idx + 1}</span>
                    {selectedProblemId === p.id && <motion.div layoutId="indicator" className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                  </div>
                  <div className="text-[10px] opacity-70 truncate mt-1">({p.givenData.x}, {p.givenData.y})</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <BookOpen className="w-3 h-3" />
              Section 9: Value & Quad
            </h2>
            <div className="space-y-2">
              {sec9Problems.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProblemId(p.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all text-sm font-medium border ${
                    selectedProblemId === p.id
                      ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm'
                      : 'border-transparent text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>Example {idx + 1}</span>
                    {selectedProblemId === p.id && <motion.div layoutId="indicator" className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                  </div>
                  <div className="text-[10px] opacity-70 truncate mt-1">{p.givenData.func} = {p.givenData.value}, Q{p.givenData.quadrant}</div>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-10 lg:p-16 h-screen overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          <motion.div
            key={selectedProblemId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProblemView problem={selectedProblem} />
          </motion.div>

          <footer className="mt-20 py-10 border-t border-gray-100 text-center text-xs text-gray-400 font-medium">
            <p>Guided Practice: Lesson 11 - Trigonometry Basics</p>
            <p className="mt-1">Santa Ana College | Precalculus</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

