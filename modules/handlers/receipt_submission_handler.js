const fs = require('fs');
const { replaceSpaces } = require('./questions_upload_handler');

function submitReceipt(req, res) {
    const fileName =  replaceSpaces(`${req.body.name} ${new Date().toDateString()} ${req.file.originalname}`);

    if (fs.existsSync(`./rsc/submissions/receipts/${fileName}`)) {
      fs.unlinkSync(`./rsc/submissions/receipts/${req.file.filename}`);
      res.send(JSON.stringify({ submitted: false }));
      return;
    }

    fs.renameSync(`./rsc/submissions/receipts/${req.file.filename}`, `./rsc/submissions/receipts/${fileName}`);
    res.send(JSON.stringify({ submitted: true }));
}

module.exports = { submitReceipt };
