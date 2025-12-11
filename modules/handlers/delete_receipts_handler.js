const fs = require('fs');

function deleteAllReceipts(res) {
  const allReceipts = fs.readdirSync('./rsc/submissions/receipts');

  for (var i = 0; i < allReceipts.length; i++) {
    fs.unlinkSync(`./rsc/submissions/receipts/${allReceipts[i]}`);
  }

  res.send();
}

module.exports = { deleteAllReceipts }
