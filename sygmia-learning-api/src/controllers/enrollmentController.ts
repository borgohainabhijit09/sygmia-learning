import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Enroll in a course (Student)
export const enrollInCourse = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const studentId = (req as any).user.userId;

    // Check if already enrolled
    const existing = await prisma.enrollment.findUnique({
      where: {
        studentId_courseId: {
          studentId,
          courseId,
        }
      }
    });

    if (existing) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        studentId,
        courseId,
      }
    });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to enroll in course' });
  }
};

// Get my courses (Student)
export const getMyCourses = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.userId;

    const enrollments = await prisma.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: {
            instructor: {
              select: { firstName: true, lastName: true }
            },
            modules: {
              include: { chapters: true }
            }
          }
        }
      }
    });

    res.json(enrollments.map(e => e.course));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch enrolled courses' });
  }
};

// Mark chapter as complete (Student)
export const markChapterComplete = async (req: Request, res: Response) => {
  try {
    const { chapterId } = req.params;
    const studentId = (req as any).user.userId;

    const progress = await prisma.chapterProgress.upsert({
      where: {
        studentId_chapterId: {
          studentId,
          chapterId,
        }
      },
      update: {
        completed: true,
        completedAt: new Date(),
      },
      create: {
        studentId,
        chapterId,
        completed: true,
        completedAt: new Date(),
      }
    });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Failed to mark chapter as complete' });
  }
};
