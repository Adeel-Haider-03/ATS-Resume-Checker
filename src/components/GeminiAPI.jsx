import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown'; // Import the ReactMarkdown component
import './GeminiAPI.css';

function GeminiAPI({ ResumeKeywords, JobDesc }) {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Function to call the API
  const apiCall = async () => {
    if (!ResumeKeywords || !JobDesc) {
      setError('Please provide both resume keywords and job description.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: ResumeKeywords, jobDescription: JobDesc }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.analysis) {
        setError(data.error || 'An error occurred while fetching the response. Please try again later.');
        return;
      }
      setResponse(data.analysis);
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred while fetching the response. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <button onClick={apiCall} disabled={isLoading}>Check</button>
      {isLoading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      
      {/* Render the AI response using ReactMarkdown */}
      {response && !isLoading && (
        <div className="response">
          <ReactMarkdown>{response}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default GeminiAPI;
