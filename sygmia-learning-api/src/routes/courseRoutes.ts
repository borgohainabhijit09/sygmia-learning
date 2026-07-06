import express from 'express';
import { getCourses, getCourse, createCourse, updateCourse, deleteCourse, createModule, createChapter } from '../controllers/courseController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authenticate);

// Course routes
router.get('/', getCourses);
router.get('/:id', getCourse);
router.post('/', createCourse);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

// Module routes
router.post('/:courseId/modules', createModule);

// Chapter routes
router.post('/modules/:moduleId/chapters', createChapter);

export default router;
