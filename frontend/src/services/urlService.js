export async function shortenUrl(url) {
  const request = await fetch ('/shorten', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    })  
  const response = await request.json();
  return response.shortUrl;
}