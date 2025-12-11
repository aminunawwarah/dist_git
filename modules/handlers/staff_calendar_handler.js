const fs = require('fs');

function uploadStaffCalendar(req, res) {
    if (req.file.originalname !== 'staff_calendar.pdf') {
        fs.unlinkSync(`./rsc/submissions/calendar/${req.file.filename}`);
        res.send(JSON.stringify({ uploaded: false }));
        return;
    }
    
    fs.renameSync(`./rsc/submissions/calendar/${req.file.filename}`, `./rsc/submissions/calendar/${req.file.originalname}`);
    res.send({ uploaded: true });
}

module.exports = { uploadStaffCalendar };