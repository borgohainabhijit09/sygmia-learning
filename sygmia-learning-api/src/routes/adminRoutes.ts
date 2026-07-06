import express from 'express';
import { getDashboardStats, getStudents, getAttendance, markAttendance, getProgress, assignCourse, toggleAccountStatus, resetUserPassword, getFees, recordFee, markPaymentAsPaid } from '../controllers/adminController';
import { authenticate, requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authenticate, requireAdmin);

router.get('/dashboard-stats', getDashboardStats);
router.get('/students', getStudents);
router.get('/attendance', getAttendance);
router.post('/attendance', markAttendance);
router.get('/progress', getProgress);
router.post('/enrollments', assignCourse);
router.put('/students/:id/suspend', toggleAccountStatus);
router.put('/students/:id/password', resetUserPassword);
router.get('/fees', getFees);
router.post('/fees', recordFee);
router.put('/fees/:id/pay', markPaymentAsPaid);

export default router;
