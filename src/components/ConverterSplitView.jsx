import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle, Copy, Delete, Upload } from 'lucide-react';

const ConverterSplitView = ({
    input, setInput, output, error,
    delimiter, setDelimiter, showLengthMarkers, setShowLengthMarkers
}) => {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleCopy = () => {
        if (output) {
            navigator.clipboard.writeText(output);
        }
    };

    const handleClear = () => {
        setInput('');
    };

    const handleFileUpload = (file) => {
        if (file && file.type === 'application/json') {
            const reader = new FileReader();
            reader.onload = (e) => {
                setInput(e.target.result);
            };
            reader.readAsText(file);
        } else {
            alert('Please upload a valid JSON file.');
        }
    };

    const onFileChange = (e) => {
        const file = e.target.files[0];
        handleFileUpload(file);
        // Reset input so same file can be selected again if needed
        e.target.value = '';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        handleFileUpload(file);
    };

    const triggerFileUpload = () => {
        fileInputRef.current.click();
    };

    return (
        <div className="flex flex-col md:flex-row gap-6 h-[600px]">
            {/* Input Section */}
            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">JSON Input</h2>
                    <div className="flex items-center space-x-2">
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={onFileChange}
                            accept=".json"
                            className="hidden"
                        />
                        <button
                            onClick={triggerFileUpload}
                            className="text-slate-400 hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400 transition-colors p-1"
                            title="Upload JSON"
                        >
                            <Upload size={18} />
                        </button>
                        {error && (
                            <span className="text-xs text-red-500 dark:text-red-400 flex items-center bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded border border-red-100 dark:border-red-900/30">
                                <AlertCircle size={12} className="mr-1" /> Invalid
                            </span>
                        )}
                        {!error && input && (
                            <span className="text-xs text-green-500 dark:text-green-400 flex items-center bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded border border-green-100 dark:border-green-900/30">
                                <CheckCircle size={12} className="mr-1" /> Valid
                            </span>
                        )}
                        {input && (
                            <button
                                onClick={handleClear}
                                className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors p-1"
                                title="Clear Input"
                            >
                                <Delete size={18} />
                            </button>
                        )}
                    </div>
                </div>
                <div
                    className={`flex-1 flex flex-col relative ${isDragging ? 'ring-2 ring-blue-500 ring-offset-2 rounded-lg' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {isDragging && (
                        <div className="absolute inset-0 bg-blue-50/90 dark:bg-blue-900/50 z-10 rounded-lg flex items-center justify-center border-2 border-dashed border-blue-500">
                            <div className="text-blue-600 dark:text-blue-300 font-medium flex flex-col items-center">
                                <Upload size={48} className="mb-2" />
                                <span>Drop JSON file here</span>
                            </div>
                        </div>
                    )}
                    <textarea
                        className={`flex-1 w-full p-4 font-mono text-sm bg-slate-50 dark:bg-zinc-900 border rounded-lg focus:ring-2 focus:outline-none resize-none transition-all
                ${error ? 'border-red-300 dark:border-red-900/50 focus:ring-red-200 dark:focus:ring-red-900/30' : 'border-slate-200 dark:border-zinc-700 focus:ring-blue-200 dark:focus:ring-indigo-900/30 text-slate-700 dark:text-slate-300'}`}
                        placeholder='Paste your JSON here or drag & drop a file...'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        spellCheck="false"
                    />
                </div>
                {error && (
                    <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400 text-sm rounded-md border border-red-100 dark:border-red-900/20 flex items-start">
                        <AlertCircle size={18} className="mt-0.5 mr-2 flex-shrink-0" />
                        {error}
                    </div>
                )}
            </div>

            {/* Output Section */}
            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Toon Narrative</h2>
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                            <select
                                value={delimiter}
                                onChange={(e) => setDelimiter(e.target.value)}
                                className="text-xs bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded px-2 py-1 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                title="Select Delimiter"
                            >
                                <option value="comma">Comma</option>
                                <option value="tab">Tab</option>
                                <option value="pipe">Pipe</option>
                                <option value="narrative">Narrative</option>
                            </select>
                        </div>

                        <label className="flex items-center space-x-1 cursor-pointer" title="Show Length Markers">
                            <input
                                type="checkbox"
                                checked={showLengthMarkers}
                                onChange={(e) => setShowLengthMarkers(e.target.checked)}
                                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3 h-3"
                            />
                            <span className="text-xs text-slate-500 dark:text-slate-400">Markers</span>
                        </label>

                        <button
                            onClick={handleCopy}
                            className="text-slate-400 hover:text-blue-600 dark:text-slate-500 dark:hover:text-indigo-400 transition-colors"
                            title="Copy to clipboard"
                        >
                            <Copy size={18} />
                        </button>
                    </div>
                </div>
                <div className="flex-1 w-full p-6 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg overflow-y-auto prose prose-slate dark:prose-invert max-w-none">
                    {output ? (
                        <pre className="whitespace-pre-wrap font-sans text-slate-700 dark:text-slate-300 leading-relaxed">
                            {output}
                        </pre>
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600 text-sm italic">
                            Waiting for input...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ConverterSplitView;
