'use client';

import { useState } from 'react';

interface ClinicalNoteInputProps {
  onAnalyze: (note: string) => void;
  loading: boolean;
}

export default function ClinicalNoteInput({
  onAnalyze,
  loading,
}: ClinicalNoteInputProps) {
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (note.trim()) {
      onAnalyze(note);
    }
  };

  const exampleNotes = [
    "Patient presents with chronic dyspnea and edema. Past medical history includes high blood pressure and an old diagnosis of type 2 diabetes. Excessive urination and thirst were also noted. Family history of heart failure.",
    "The patient has excessive urination and thirst, suggestive of DI. No other significant findings.",
    "Patient reports elevated blood pressure readings over the past month. Family history of hypertension present.",
  ];

  const handleExampleClick = (example: string) => {
    setNote(example);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Clinical Note Input
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="clinical-note"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Enter Clinical Note
          </label>
          <textarea
            id="clinical-note"
            rows={12}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            placeholder="Enter the clinical note text here..."
            disabled={loading}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">
            Example Notes:
          </p>
          <div className="space-y-2">
            {exampleNotes.map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleExampleClick(example)}
                disabled={loading}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 rounded border border-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {example.substring(0, 80)}...
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !note.trim()}
          className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Analyzing...' : 'Analyze Clinical Note'}
        </button>
      </form>
    </div>
  );
}

