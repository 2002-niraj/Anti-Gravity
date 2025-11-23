import React, { useState, useEffect } from 'react';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import ConverterSplitView from './components/ConverterSplitView';
import { validateJSON, jsonToToon, getDetailedError } from './utils/parser';
import { calculateMetrics } from './utils/metrics';

function App() {
  const [input, setInput] = useState(`{
  "hello": {
    "niraj": {
      "shiva": "nalla"
    },
    "niranjan": "unemployed"
  }
}`);
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState({
    inputTokens: 0,
    outputTokens: 0,
    saved: 0,
    efficiency: 0
  });
  const [theme, setTheme] = useState('light');
  const [delimiter, setDelimiter] = useState(',');
  const [showLengthMarkers, setShowLengthMarkers] = useState(false);
  const [format, setFormat] = useState('tree');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    if (!input.trim()) {
      setOutput('');
      setError(null);
      setMetrics({ inputTokens: 0, outputTokens: 0, saved: 0, efficiency: 0 });
      return;
    }

    try {
      const parsed = JSON.parse(input);

      // Validate
      const validation = validateJSON(parsed);
      if (!validation.isValid) {
        setError(validation.error);
        setOutput('');
        // Still calculate input tokens even if invalid structure?
        // Maybe not, keep it clean.
        setMetrics(prev => ({ ...prev, inputTokens: Math.ceil(input.length / 4) }));
        return;
      }

      setError(null);

      // Convert
      const toonText = jsonToToon(parsed, 1, { delimiter, showLengthMarkers, format });
      setOutput(toonText);

      // Metrics
      const newMetrics = calculateMetrics(input, toonText);
      setMetrics(newMetrics);

    } catch (e) {
      setError(getDetailedError(e, input));
      setOutput('');
      setMetrics(prev => ({ ...prev, inputTokens: Math.ceil(input.length / 4) }));
    }
  }, [input, delimiter, showLengthMarkers, format]);

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">JSON to Toon Converter</h1>
        <p className="text-slate-600 dark:text-slate-400">Transform technical JSON into human-readable narratives optimized for LLMs.</p>
      </div>

      <Dashboard metrics={metrics} />

      <ConverterSplitView
        input={input}
        setInput={setInput}
        output={output}

        error={error}
        delimiter={delimiter}
        setDelimiter={setDelimiter}
        showLengthMarkers={showLengthMarkers}
        setShowLengthMarkers={setShowLengthMarkers}
        format={format}
        setFormat={setFormat}
      />
    </Layout>
  );
}

export default App;
