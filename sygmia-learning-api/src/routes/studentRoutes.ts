import express from 'express';
import { getDashboardStats, getAttendance, markAttendance, getAssignments, getProjects, getFees, updateProfile, updatePassword, getCourses, getCourseContent, toggleChapterProgress } from '../controllers/studentController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authenticate);

router.get('/dashboard-stats', getDashboardStats);
router.get('/attendance', getAttendance);
router.post('/attendance', markAttendance);
router.get('/assignments', getAssignments);
router.get('/projects', getProjects);
router.get('/fees', getFees);
router.get('/courses', getCourses);
router.get('/courses/:courseId/content', getCourseContent);
router.post('/chapters/:chapterId/progress', toggleChapterProgress);
router.put('/profile', updateProfile);
router.put('/profile/password', updatePassword);

export default router;
