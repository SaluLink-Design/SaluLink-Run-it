'use client';

import { useState } from 'react';
import ClinicalNoteInput from '@/components/ClinicalNoteInput';
import ResultsDisplay from '@/components/ResultsDisplay';
import Header from '@/components/Header';

export default function Home() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (clinicalNote: string) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/backend/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clinical_note: clinicalNote }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze clinical note');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Authi 1.0
          </h1>
          <p className="text-lg text-gray-600">
            Clinical Condition Identification System
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Identify Cardiovascular and Endocrine conditions from clinical notes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <ClinicalNoteInput onAnalyze={handleAnalyze} loading={loading} />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            )}
            {results && <ResultsDisplay results={results} />}
            {!results && !loading && !error && (
              <div className="text-center text-gray-500 py-12">
                Enter a clinical note to begin analysis
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

