const fs = require('fs');

function uploadCalendar(req, res) {
    if (req.file.originalname !== 'general_calendar.pdf') {
        fs.unlinkSync(`./rsc/submissions/calendar/${req.file.filename}`);
        res.send(JSON.stringify({ uploaded: false }));
    } else {
        fs.renameSync(`./rsc/submissions/calendar/${req.file.filename}`, `./rsc/submissions/calendar/${req.file.originalname}`);
        res.send(JSON.stringify({ uploaded: true }));
    }
}

module.exports = { uploadCalendar };