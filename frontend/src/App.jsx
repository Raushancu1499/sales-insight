import { useState } from 'react';
import axios from 'axios';
import { Upload, Mail, CheckCircle2, AlertCircle, FileSpreadsheet, Loader2 } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [summary, setSummary] = useState('');

  // Use environment variable if it exists (for Vercel/Render), otherwise fallback to localhost (for Local Docker Compose)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/analyze';

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !email) return;

    setStatus('uploading');
    setErrorMessage('');
    setSummary('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('email', email);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-api-key': 'your_secret_api_key_here' // Ideally from env var or user input
        }
      });
      setStatus('success');
      setSummary(response.data.summary || 'Summary sent to email!');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err.response?.data?.error || 'An unexpected error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
            <FileSpreadsheet className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            The Sales Insight Automator
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Upload your quarterly sales data (CSV/Excel) and instantly get an AI-generated executive summary sent to your inbox.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sales Data File
              </label>
              <div 
                className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-lg transition-colors ${
                  file ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="space-y-1 text-center">
                  {!file ? (
                    <>
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600 justify-center">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv, .xlsx" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        CSV, XLSX up to 10MB
                      </p>
                    </>
                  ) : (
                    <div className="flex flex-col items-center">
                      <FileSpreadsheet className="h-8 w-8 text-blue-500 mb-2" />
                      <p className="text-sm font-medium text-gray-900">{file.name}</p>
                      <button type="button" onClick={() => setFile(null)} className="mt-2 text-xs text-red-500 hover:text-red-700">
                        Remove file
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Recipient Email
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-3 bg-gray-50"
                  placeholder="executive@rabbitt.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={!file || !email || status === 'uploading'}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {status === 'uploading' ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                    Analyzing Data...
                  </>
                ) : (
                  'Generate & Send Summary'
                )}
              </button>
            </div>
          </form>

          {/* Status Messages */}
          {status === 'success' && (
            <div className="mt-6 rounded-md bg-green-50 p-4 border border-green-200 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-green-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800">Successfully completed</h3>
                  <div className="mt-2 text-sm text-green-700">
                    <p>The executive summary has been sent to <strong>{email}</strong>.</p>
                  </div>
                  {summary && (
                    <div className="mt-4 p-4 bg-white rounded shadow-inner text-sm text-gray-800 border border-green-100 max-h-40 overflow-y-auto">
                      <strong>Preview:</strong><br/>
                      {summary}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="mt-6 rounded-md bg-red-50 p-4 border border-red-200 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Analysis failed</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{errorMessage}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
