const http = require('http');

const TARGET_PATH = '/abdullahalafjal31_gmail_com';
const PORT = process.env.PORT || 3000;

function parseNaturalNumber(str) {
    if (typeof str !== 'string' || !/^[1-9]\d*$/.test(str)) {
        return null;
    }
    try {
        const val = BigInt(str);
        return val > 0n ? val : null;
    } catch {
        return null;
    }
}

function gcd(a, b) {
    while (b !== 0n) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    const baseUrl = `http://${req.headers.host || 'localhost'}`;
    let parsedUrl;
    try {
        parsedUrl = new URL(req.url, baseUrl);
    } catch {
        res.writeHead(400);
        return res.end('NaN');
    }

    const cleanPath = parsedUrl.pathname.replace(/\/+$/, '').toLowerCase();

    if (req.method === 'GET' && cleanPath === TARGET_PATH) {
        const x = parseNaturalNumber(parsedUrl.searchParams.get('x'));
        const y = parseNaturalNumber(parsedUrl.searchParams.get('y'));

        res.writeHead(200);
        if (x !== null && y !== null) {
            res.end(lcm(x, y).toString());
        } else {
            res.end('NaN');
        }
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
}); 

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Test link: http://localhost:${PORT}${TARGET_PATH}?x=30&y=50`);
});
