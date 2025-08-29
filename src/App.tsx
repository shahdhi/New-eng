import React, { useState, useEffect } from 'react';
import { Clock, FileText, CheckCircle } from 'lucide-react';
import Timer from './components/Timer';
import WordCounter from './components/WordCounter';
import BandDescriptors from './components/BandDescriptors';
import HonorCode from './components/HonorCode';
import TestInstructions from './components/TestInstructions';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import TestComplete from './components/TestComplete';

type TestPhase = 'honor-code' | 'instructions' | 'band-descriptors' | 'test' | 'complete';

interface TestData {
  task1: string;
  task2: string;
  startTime: number;
  timeRemaining: number;
}

function App() {
  const [currentPhase, setCurrentPhase] = useState<TestPhase>('honor-code');
  const [testData, setTestData] = useState<TestData>({
    task1: '',
    task2: '',
    startTime: 0,
    timeRemaining: 40 * 60 // 40 minutes in seconds
  });

  // Auto-save functionality
  useEffect(() => {
    const savedData = localStorage.getItem('ielts-test-data');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setTestData(parsed);
    }
  }, []);

  useEffect(() => {
    if (currentPhase === 'test') {
      localStorage.setItem('ielts-test-data', JSON.stringify(testData));
    }
  }, [testData, currentPhase]);

  const handleStartTest = () => {
    setTestData(prev => ({
      ...prev,
      startTime: Date.now()
    }));
    setCurrentPhase('test');
  };

  const handleTimeUp = () => {
    setCurrentPhase('complete');
    localStorage.removeItem('ielts-test-data');
  };

  const handleSubmitTest = () => {
    setCurrentPhase('complete');
    localStorage.removeItem('ielts-test-data');
  };

  const updateTask1 = (content: string) => {
    setTestData(prev => ({ ...prev, task1: content }));
  };

  const updateTask2 = (content: string) => {
    setTestData(prev => ({ ...prev, task2: content }));
  };

  const updateTimeRemaining = (time: number) => {
    setTestData(prev => ({ ...prev, timeRemaining: time }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-slate-800">English Proficiency Test</h1>
                <p className="text-sm text-slate-600">Academic Writing Assessment</p>
              </div>
            </div>
            {currentPhase === 'test' && (
              <div className="flex items-center space-x-6">
                <Timer 
                  initialTime={testData.timeRemaining}
                  onTimeUp={handleTimeUp}
                  onTimeUpdate={updateTimeRemaining}
                />
                <div className="flex items-center space-x-4">
                  <WordCounter text={testData.task1} label="Task 1" />
                  <WordCounter text={testData.task2} label="Task 2" />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {currentPhase === 'honor-code' && (
          <HonorCode onAccept={() => setCurrentPhase('instructions')} />
        )}

        {currentPhase === 'instructions' && (
          <TestInstructions onContinue={() => setCurrentPhase('band-descriptors')} />
        )}

        {currentPhase === 'band-descriptors' && (
          <BandDescriptors onContinue={handleStartTest} />
        )}

        {currentPhase === 'test' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-800">Writing Assessment</h2>
                <button
                  onClick={handleSubmitTest}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Submit Test</span>
                </button>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-8">
                <Task1 
                  content={testData.task1}
                  onChange={updateTask1}
                />
                <Task2 
                  content={testData.task2}
                  onChange={updateTask2}
                />
              </div>
            </div>
          </div>
        )}

        {currentPhase === 'complete' && (
          <TestComplete 
            task1Content={testData.task1}
            task2Content={testData.task2}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>© 2025 English Proficiency Assessment Platform</p>
            <div className="flex items-center space-x-4">
              <span>Modeled after IELTS Academic Writing</span>
              <span>•</span>
              <span>40-minute duration</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;