const resultUploadHandler = require('./handlers/result_upload_handler');
const resultFetchHandler = require('./handlers/result_fetch_handler');
const resultUpdateHandler = require('./handlers/result_update_handler');
const deleteResultHandler = require('./handlers/delete_result_handler');
const viewResultsHandler = require('./handlers/view_results_handler');
const signupHandler = require('./handlers/signup_handler');
const removeUserHandler = require('./handlers/remove_user_handler');
const studentRegistration = require('./handlers/student_registration_handler');
const removeStudentHandler = require('./handlers/remove_student_handler');
const viewStudentHandler = require('./handlers/view_student_information_handler');
const messageHandler = require('./handlers/message_handler');
const validSignin = require('./handlers/signin_validation_handler');
const signinUser = require('./handlers/signin_handler');
const schoolFeesHanlder = require('./handlers/school_fees_payment_handler');
const transactionHandler = require('./handlers/transaction_handler');
const fetchTransactionHandler = require('./handlers/fetch_transaction_handler');
const updateClassHandler = require('./handlers/update_student_class');
const projectsUploadHandler = require('./handlers/projects_upload_handler');
const calendarUploadHandler = require('./handlers/calendar_upload_handler');
const staffCalendarHandler = require('./handlers/staff_calendar_handler');
const registerStaffHandler = require('./handlers/register_staff_handler');
const classInfoHandler = require('./handlers/class_info_handler');
const assessmentsHandler = require('./handlers/assessments_handler');
const fetchAssessmentHandler = require('./handlers/fetch_assessment_handler');
const deleteAssessmentHandler = require('./handlers/delete_assessment_handler');
const updateStaffClassHandler = require('./handlers/update_staff_class');
const viewUserHandler = require('./handlers/view_user_handler');
const deleteAllFilesHandler = require('./handlers/delete_all_files_handler');
const admissiontStatusHandler = require('./handlers/alter_admission_status_handler');
const uploadSchoolFeesBreakdownHandler = require('./handlers/school_fees_upload_handler');
const removeTransactionHandler = require('./handlers/remove_transaction_handler')
const downloadDatabaseHandler = require('./handlers/download_database_handler');
const fetchBestStudentsHandler = require('./handlers/fetch_best_students_assessment_handler');
const changeResultAccessHandler = require('./handlers/change_result_access_handler');
const receiptSubmissionHandler = require('./handlers/receipt_submission_handler');
const deleteAllReceiptsHandler = require('./handlers/delete_receipts_handler');
const fetchSchoolFeesHandler = require('./handlers/fetch_school_fees_handler');
const fetchReceiptsHandler = require('./handlers/fetch_receipts_handler');
const assessmentFetchUpdateHandler = require('./handlers/assessment_update_fetch_handler');
const assessmentUpdateHandler = require('./handlers/assessment_update_handler');
const fetchParentResultHandler = require('./handlers/parents_view_result_handler');
const resultSubmissionStatus = require('./handlers/result_submission_status_handler');
const { uploadQuestions } = require('./handlers/questions_upload_handler');
const { obtainUserInformation } = require('./handlers/obtain-user-information');
const { updateParentInformation } = require('./handlers/update-parent-information');
const { updateTeacherInformation } = require('./handlers/update-teacher-information');
const { obtainStudentNames } = require('./handlers/obtain-student-names');
const { addNewSubject } = require('./handlers/add_new_subject_handler');
const { deleteSubject } = require('./handlers/delete_subject');
const { updateClassSubjects } = require('./handlers/update_subjects_handler');
const { viewClassSubjects } = require('./handlers/view_class_subjects_handler');

const multer = require('multer');
const express = require('express');
const app = express();

const questionsUpload = multer({ dest: './rsc/submissions/questions' });
const calendarUpload = multer({ dest: './rsc/submissions/calendar' });
const staffCalendarUpload = multer({ dest: './rsc/submissions/calendar' });
const schoolFeesUpload = multer({ dest: './rsc/submissions/calendar' });
const projectsUpload = multer({ dest: './rsc/submissions/projects' });
const receiptSubmission = multer({ dest: './rsc/submissions/receipts' });

function start() {
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static('rsc'));
    app.use(express.json());
    app.set('view engine', 'ejs');
    app.listen(process.env.PORT || 8000);

    app.get('/', (req, res ) => res.render('home'));
    app.get('/admissions', (req, res) => res.render('admissions'));
    app.get('/acheivements', (req, res) => res.render('achievements'));
    app.get('/calendar', (req, res) => res.render('calendar'));
    app.get('/donation', (req, res) => res.render('donation'));
    app.get('/mission', (req, res) => res.render('mission'));
    app.get('/programs', (req, res) => res.render('programs'));
    app.get('/staff', (req, res) => res.render('staff'));
    app.get('/vision', (req, res) => res.render('vision'));
    app.get('/about', (req, res) => res.render('about'));
    app.get('/signin', (req, res) => res.render('signin'));
    app.post('/create_new_user', (req, res) => signupHandler.addNewUser(req, res));
    app.post('/register_staff', (req, res) => registerStaffHandler.registerStaff(req, res));
    app.post('/remove_user', (req, res) => removeUserHandler.removeUser(req, res));
    app.post('/student_registration', (req, res) => studentRegistration.registerStudent(req, res));
    app.post('/remove_student', (req, res) => removeStudentHandler.removeStudent(req, res));
    app.post('/view_student_information', (req, res) => viewStudentHandler.viewStudentInformation(req, res));
    app.post('/send_message', (req, res) => messageHandler.sendMessage(req, res));
    app.post('/signin_validation', (req, res) => validSignin.validateSignin(req, res));
    app.post('/signin', (req, res) => signinUser.signinUser(req, res));
    app.post('/make_school_fees_payment', (req, res) => schoolFeesHanlder.makeSchoolFeesPayment(req, res));
    app.post('/submit_transaction', (req, res) => transactionHandler.settleTransaction(req, res));
    app.post('/fetch_transaction', (req, res) => fetchTransactionHandler.fetchRecord(req, res));
    app.post('/update_student_class', (req, res) => updateClassHandler.updateStudentClass(req, res));
    app.post('/get_class_info', (req, res) => classInfoHandler.getClassInfo(req, res));
    app.post('/submit_assessment', (req, res) => assessmentsHandler.submitAssessment(req, res));
    app.post('/view_assessment', (req, res) => fetchAssessmentHandler.fetchAssessment(req, res));
    app.post('/delete_assessment', (req, res) => deleteAssessmentHandler.deleteAssessment(req, res));
    app.post('/update_staff_class', (req, res) => updateStaffClassHandler.staffUpdateClass(req, res));
    app.post('/search_user', (req, res) => viewUserHandler.viewUserInformation(req, res));
    app.post('/change_admission_status', (req, res) => admissiontStatusHandler.changeAdmissionStatus(req, res));
    app.post('/upload_school_fees_breakdown', schoolFeesUpload.single('file'), (req, res) => uploadSchoolFeesBreakdownHandler.submitSchoolFee(req, res));
    app.post('/remove_transaction', (req, res) => removeTransactionHandler.removeTransactionRecord(req, res));
    app.post('/download_database', (req, res) => downloadDatabaseHandler.downloadDatabase(res));
    app.post('/fetch_best_students', (req, res) => fetchBestStudentsHandler.fetchBestStudents(req, res));
    app.post('/change_result_access', (req, res) => changeResultAccessHandler.changeResultAccess(req, res));
    app.post('/submit_receipt', receiptSubmission.single('file'), (req, res) => receiptSubmissionHandler.submitReceipt(req, res));
    app.post('/delete_receipts', (req, res) => deleteAllReceiptsHandler.deleteAllReceipts(res));
    app.post('/fetch_school_fees_information', (req, res) => fetchSchoolFeesHandler.fetchSchoolFees(req, res));
    app.post('/fetch_receipts', (req, res) => fetchReceiptsHandler.fetchReceipts(req, res));
    app.post('/fetch_update_assessment', (req, res) => assessmentFetchUpdateHandler.fetchAssessment(req, res));
    app.post('/update_assessment', (req, res) => assessmentUpdateHandler.updateAssessment(req, res));
    app.post('/view_parent_results', (req, res) => fetchParentResultHandler.sendResults(req, res));
    app.post('/project_upload', projectsUpload.single('file'), (req, res) => projectsUploadHandler.uploadProject(req, res));
    app.post('/change_results_submission_status', (req, res) => resultSubmissionStatus.changeSubmissionStatus(req, res));

    app.post('/upload_questions', questionsUpload.single('file'), (req, res) => {
        uploadQuestions(req, res);
    });

    app.post('/upload_projects', projectsUpload.single('file'), (req, res) => {
        projectsUploadHandler.uploadProject(req, res);
    });

    app.post('/upload_calendar', calendarUpload.single('file'), (req, res) => {
        calendarUploadHandler.uploadCalendar(req, res);
    });

    app.post('/upload_staff_calendar', staffCalendarUpload.single('file'), (req, res) => {
        staffCalendarHandler.uploadStaffCalendar(req, res);
    });

    app.post('/result_upload', (req, res) => {
        resultUploadHandler.saveResult(req, res);
    });

    app.post('/view_results', (req, res) => {
        viewResultsHandler.sendResults(req, res);
    });

    app.post('/result_update', (req, res) => {
        resultUpdateHandler.updateResult(req, res);
    })
    app.post('/result_fetch', (req, res) => {
        resultFetchHandler.fetchResult(req, res);
    });

    app.post('/obtain-user-information', (req, res) => {
        obtainUserInformation(req, res);
    });

    app.post('/obtain-student-names', (req, res) => {
        obtainStudentNames(req, res);
    });

    app.post('/view_class_subjects', (req, res) => {
        viewClassSubjects(req, res);
    });

    app.put('/update-parent-information', (req, res) => {
        updateParentInformation(req, res);
    });

    app.put('/update-teacher-information', (req, res) => {
        updateTeacherInformation(req, res);
    });

    app.put('/add_new_subject', (req, res) => {
        addNewSubject(req, res);
    });

    app.put('/update_class_subjects', (req, res) => {
        updateClassSubjects(req, res);
    });

    app.delete('/delete_result', (req, res) => {
        deleteResultHandler.deleteResult(req, res);
    });

    app.delete('/delete_all_files', (req, res) => {
        deleteAllFilesHandler.deleteAllFiles(res);
    });

    app.delete('/delete_subject', (req, res) => {
        deleteSubject(req, res);
    });

    app.use((req, res) => res.render('404'));
}

module.exports = { start };