import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all courses (Admin & Student)
export const getCourses = async (req: Request, res: Response) => {
  try {
    const courses = await prisma.course.findMany({
      include: {
        instructor: {
          select: { firstName: true, lastName: true }
        },
        modules: {
          include: { chapters: true }
        }
      }
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch courses' });
  }
};

export const getCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        modules: {
          include: { chapters: true },
          orderBy: { order: 'asc' }
        }
      }
    });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch course' });
  }
};


// Create a course (Admin)
export const createCourse = async (req: Request, res: Response) => {
  try {
    const { title, description, thumbnail } = req.body;
    // Assuming req.user is set by auth middleware
    const instructorId = (req as any).user.id;

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        instructorId,
      }
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create course' });
  }
};

export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, thumbnail } = req.body;
    
    const course = await prisma.course.update({
      where: { id },
      data: { title, description, thumbnail }
    });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update course' });
  }
};

export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.course.delete({
      where: { id }
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete course' });
  }
};

// Create a module (Admin)
export const createModule = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const { title, description, order } = req.body;

    const module = await prisma.module.create({
      data: {
        title,
        description,
        order,
        courseId,
      }
    });
    res.status(201).json(module);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create module' });
  }
};

// Create a chapter (Admin)
export const createChapter = async (req: Request, res: Response) => {
  try {
    const { moduleId } = req.params;
    const { title, content, videoUrl, order } = req.body;

    const chapter = await prisma.chapter.create({
      data: {
        title,
        content,
        videoUrl,
        order,
        moduleId,
      }
    });
    res.status(201).json(chapter);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create chapter' });
  }
};
