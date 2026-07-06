import express from 'express';
import { enrollInCourse, getMyCourses, markChapterComplete } from '../controllers/enrollmentController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authenticate);

// Enrollments
router.post('/courses/:courseId/enroll', enrollInCourse);
router.get('/my-courses', getMyCourses);

// Progress
router.post('/chapters/:chapterId/complete', markChapterComplete);

export default router;
