const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const hostname = '127.0.0.1';
const port = 3000;

const frontendPath = path.resolve(
    __dirname,
    '../../frontend/dist'
);

const contentTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.svg': 'image/svg+xml',
};

const saveUrls = new Map();

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);
    const pathname = new URL(req.url, `http://${hostname}:${port}`).pathname;

    if (req.method === 'POST' && pathname === '/shorten') {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const {url} =  JSON.parse(body)
            const parsedUrl = new URL(url)
            const shortUrlHash = crypto.hash('sha256', parsedUrl.href, 'hex').slice(0,8);

            saveUrls.set(shortUrlHash, parsedUrl.href);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ shortUrl: `http://${hostname}:${port}/${shortUrlHash}` }));
        });
        return
    }

    if (req.method === 'GET') {
        const hash = pathname.slice(1);
        const originalUrl = saveUrls.get(hash);

        if (originalUrl) {
            res.writeHead(302, { 'Location': originalUrl });
            return res.end();
        }
        
    }


    let filePath

    if (pathname === '/') {
        filePath = path.join(frontendPath, 'index.html');
    } else {
        filePath = path.resolve(frontendPath, `.${pathname}`);
    }

    if (req.method !== 'GET' || !filePath.startsWith(frontendPath + path.sep)) {
        res.writeHead(404);
        return res.end('404 Not Found');
    } 

    fs.readFile(filePath, (error, data) => {
        if (error) {
            res.writeHead(404);
            return res.end('404 Not Found');
        }
        
        const extention = path.extname(filePath);

        res.writeHead(200, {
            'Content-Type': 
            contentTypes[extention] || 'application/octet-stream',
        });

        res.end(data);
    })      
})

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});