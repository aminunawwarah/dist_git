const fs = require('fs');

function fetchReceipts(req, res) {
    const { parentName, term, session } = req.body;
    
    if (!fs.existsSync(`./db/users/parents/${parentName}/${session}_${term}_receipts.json`)) {
        res.send(JSON.stringify({ data: null }));
        return;
    }

    const receipts = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/${session}_${term}_receipts.json`));

    if (receipts.length < 1) {
        res.send(JSON.stringify({ data: null }));
        return;
    }

    res.send(JSON.stringify({ data: receipts }));
}

module.exports = { fetchReceipts }