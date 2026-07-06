import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;

    // Get active course/project
    const enrollment = await prisma.enrollment.findFirst({
      where: { studentId },
      include: {
        course: {
          include: { 
            instructor: true, 
            modules: { include: { chapters: true } } 
          }
        }
      },
      orderBy: { enrolledAt: 'desc' }
    });

    let activeProject = null;
    if (enrollment) {
      const course = enrollment.course;
      const totalTasks = course.modules.reduce((acc, mod) => acc + mod.chapters.length, 0);
      
      const completedTasks = await prisma.chapterProgress.count({
        where: { 
          studentId, 
          chapter: { module: { courseId: course.id } }, 
          completed: true 
        }
      });

      const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      activeProject = {
        title: course.title,
        description: course.description,
        mentor: `${course.instructor.firstName} ${course.instructor.lastName}`,
        tasksCompleted: completedTasks,
        totalTasks: totalTasks > 0 ? totalTasks : 30, // Fallback if no chapters
        completionRate: completionRate > 0 ? completionRate : 0
      };
    }

    // Get monthly attendance (last 7 days for the UI or current month)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const attendanceRecords = await prisma.attendance.findMany({
      where: { studentId, date: { gte: thirtyDaysAgo } },
      orderBy: { date: 'asc' }
    });

    const monthlyAttendance = attendanceRecords.map(a => ({
      date: a.date,
      status: a.status
    }));

    // Get notifications
    const notifications = await prisma.notification.findMany({
      where: { studentId },
      orderBy: { createdAt: 'desc' },
      take: 5
    });

    // Get upcoming session
    const upcomingSession = await prisma.liveSession.findFirst({
      where: { date: { gte: new Date() } },
      orderBy: { date: 'asc' }
    });

    // Top cards stats
    const progress = activeProject ? activeProject.completionRate : 0;
    const attendancesCount = await prisma.attendance.count({ where: { studentId, status: 'PRESENT' } });
    const totalAttendances = await prisma.attendance.count({ where: { studentId } });
    const attendancePct = totalAttendances > 0 ? Math.round((attendancesCount / totalAttendances) * 100) : 0;

    const coursesEnrolled = await prisma.enrollment.count({ where: { studentId } });

    res.json({
      activeProject,
      monthlyAttendance,
      notifications,
      upcomingSession,
      progress,
      attendance: attendancePct,
      coursesEnrolled
    });

  } catch (error) {
    console.error('Failed to fetch stats:', error);
    res.status(500).json({ message: 'Failed to fetch student dashboard stats' });
  }
};

export const getAttendance = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;
    const attendance = await prisma.attendance.findMany({
      where: { studentId },
      orderBy: { date: 'desc' }
    });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
};

export const markAttendance = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of day

    const existing = await prisma.attendance.findFirst({
      where: {
        studentId,
        date: today
      }
    });

    if (existing) {
      console.log('markAttendance failed: Already marked for today for student', studentId);
      return res.status(400).json({ error: 'Attendance already marked for today' });
    }

    const newRecord = await prisma.attendance.create({
      data: {
        studentId,
        date: today,
        status: 'PRESENT'
      }
    });

    res.json(newRecord);
  } catch (error) {
    console.error('Failed to mark attendance:', error);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
};

export const getAssignments = async (req: Request, res: Response) => {
  try {
    const studentId = req.user?.id;
    const submissions = await prisma.assignmentSubmission.findMany({
      where: { studentId, assignment: { type: 'ASSIGNMENT' } },
      include: {
        assignment: {
          include: { course: { select: { title: true } } }
        }
      }
    });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
};

export const getProjects = async (req: Request, res: Response) => {
  try {
    const studentId = req.user?.id;
    const submissions = await prisma.assignmentSubmission.findMany({
      where: { studentId, assignment: { type: 'PROJECT' } },
      include: {
        assignment: {
          include: { course: { select: { title: true } } }
        }
      }
    });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

export const getFees = async (req: Request, res: Response) => {
  try {
    const studentId = req.user?.id;
    const payments = await prisma.payment.findMany({
      where: { studentId },
      orderBy: { paymentDate: 'desc' }
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch fees' });
  }
};

import bcrypt from 'bcrypt';

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { firstName, lastName } = req.body;
    
    const user = await prisma.user.update({
      where: { id: userId },
      data: { firstName, lastName },
      select: { id: true, firstName: true, lastName: true, email: true, role: true }
    });
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const updatePassword = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { currentPassword, newPassword } = req.body;
    
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) return res.status(400).json({ error: 'Incorrect current password' });
    
    const passwordHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash }
    });
    
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update password' });
  }
};

export const getCourses = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: { instructor: true }
        }
      },
      orderBy: { enrolledAt: 'desc' }
    });
    
    const courses = enrollments.map(e => ({
      ...e.course,
      enrolledAt: e.enrolledAt
    }));
    
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch enrolled courses' });
  }
};

export const getCourseContent = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;
    const { courseId } = req.params;
    
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          orderBy: { order: 'asc' },
          include: {
            chapters: {
              orderBy: { order: 'asc' },
              include: {
                progress: {
                  where: { studentId }
                }
              }
            }
          }
        }
      }
    });
    
    if (!course) return res.status(404).json({ error: 'Course not found' });
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course content' });
  }
};

export const toggleChapterProgress = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user.id;
    const { chapterId } = req.params;
    const { completed } = req.body;
    
    const progress = await prisma.chapterProgress.upsert({
      where: {
        studentId_chapterId: { studentId, chapterId }
      },
      update: {
        completed,
        completedAt: completed ? new Date() : null
      },
      create: {
        studentId,
        chapterId,
        completed,
        completedAt: completed ? new Date() : null
      }
    });
    
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle chapter progress' });
  }
};
