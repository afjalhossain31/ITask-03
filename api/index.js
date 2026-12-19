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

module.exports = (req, res) => {
    const x = parseNaturalNumber(req.query.x);
    const y = parseNaturalNumber(req.query.y);

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(x !== null && y !== null ? lcm(x, y).toString() : 'NaN');
};