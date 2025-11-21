'use client';

import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeGene = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: 'Analysis failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: '#333',
          textAlign: 'center'
        }}>
          🧬 HPRT1 Gene Classifier
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
          fontSize: '1.1rem'
        }}>
          AI-powered gene identification and database classification
        </p>

        <div style={{ marginBottom: '30px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: '600',
            color: '#333'
          }}>
            Enter Gene Sequence, Identifier, or Query:
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., HPRT1, NM_000194, gene sequence, or describe what you're looking for..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '15px',
              fontSize: '1rem',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              resize: 'vertical',
              fontFamily: 'monospace'
            }}
          />
        </div>

        <button
          onClick={analyzeGene}
          disabled={loading || !input.trim()}
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '1.1rem',
            fontWeight: '600',
            background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'transform 0.2s',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
          onMouseOver={(e) => {
            if (!loading && input.trim()) {
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {loading ? '🔬 Analyzing...' : '🚀 Analyze Gene'}
        </button>

        {result && (
          <div style={{
            marginTop: '30px',
            padding: '25px',
            background: result.error ? '#fee' : '#f0f9ff',
            borderRadius: '10px',
            border: result.error ? '2px solid #fcc' : '2px solid #bae6fd'
          }}>
            {result.error ? (
              <div style={{ color: '#c00' }}>
                <strong>Error:</strong> {result.error}
              </div>
            ) : (
              <div>
                <h2 style={{ marginTop: 0, color: '#0369a1', marginBottom: '15px' }}>
                  📊 Analysis Results
                </h2>

                {result.isHPRT1 && (
                  <div style={{
                    padding: '15px',
                    background: '#dcfce7',
                    borderRadius: '8px',
                    marginBottom: '15px',
                    border: '2px solid #86efac'
                  }}>
                    <strong style={{ color: '#166534' }}>✅ HPRT1 Gene Identified</strong>
                  </div>
                )}

                <div style={{
                  background: 'white',
                  padding: '20px',
                  borderRadius: '8px',
                  marginBottom: '15px'
                }}>
                  <h3 style={{ marginTop: 0, color: '#333' }}>Gene Information:</h3>
                  <div style={{ lineHeight: '1.8' }}>
                    <p><strong>Gene Name:</strong> {result.geneName}</p>
                    <p><strong>Full Name:</strong> {result.fullName}</p>
                    <p><strong>Chromosome:</strong> {result.chromosome}</p>
                    <p><strong>Function:</strong> {result.function}</p>
                  </div>
                </div>

                <div style={{
                  background: 'white',
                  padding: '20px',
                  borderRadius: '8px',
                  marginBottom: '15px'
                }}>
                  <h3 style={{ marginTop: 0, color: '#333' }}>Database Classification:</h3>
                  <div style={{ lineHeight: '1.8' }}>
                    {result.databases.map((db: any, idx: number) => (
                      <div key={idx} style={{
                        padding: '10px',
                        background: '#f9fafb',
                        borderRadius: '6px',
                        marginBottom: '10px',
                        borderLeft: '4px solid #667eea'
                      }}>
                        <strong>{db.name}:</strong> {db.id}
                        {db.url && (
                          <div style={{ marginTop: '5px' }}>
                            <a href={db.url} target="_blank" rel="noopener noreferrer"
                               style={{ color: '#667eea', textDecoration: 'none' }}>
                              🔗 View in {db.name}
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {result.classification && (
                  <div style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px'
                  }}>
                    <h3 style={{ marginTop: 0, color: '#333' }}>AI Classification:</h3>
                    <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                      {result.classification}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
