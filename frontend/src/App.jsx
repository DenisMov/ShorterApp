import { useState } from 'react'

import { shortenUrl } from './services/urlService.js';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    const shortedUrl = await shortenUrl(url);
    setShortUrl(shortedUrl);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortUrl);
  };

  return (
    <main className="container">
      <h1>URL Shortener</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <label>Enter your URL</label>

          <input
            type="url"
            placeholder="https://example.com/long-url"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              setShortUrl('');
            }}
            required
          />

          <button type="submit">
            Shorten URL
          </button>
        </form>

        {shortUrl && (
          <div className="result">
            <p>Your shortened URL</p>

            <div className="result-content">
              <a href={shortUrl}>{shortUrl}</a>

              <button type="button" onClick={handleCopy}>
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
