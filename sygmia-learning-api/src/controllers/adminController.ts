import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalStudents = await prisma.user.count({ where: { role: 'STUDENT' } });
    const activeCourses = await prisma.course.count();
    
    const completionRate = 65; // Mock logic until more data is present
    
    const paymentsAggregate = await prisma.payment.aggregate({
      where: { status: 'PAID' },
      _sum: { amount: true },
      _count: { id: true }
    });
    const revenue = paymentsAggregate._sum.amount || 0;
    const totalPayments = paymentsAggregate._count.id || 0;

    const recentPaymentsRaw = await prisma.payment.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        student: { select: { firstName: true, lastName: true, email: true } },
        course: { select: { title: true } }
      }
    });

    const recentPayments = recentPaymentsRaw.map(p => ({
      id: p.id,
      name: `${p.student.firstName} ${p.student.lastName}`,
      email: p.student.email,
      course: p.course.title,
      amount: p.amount,
      status: p.status,
      date: p.paymentDate ? new Date(p.paymentDate).toLocaleDateString() : 'N/A'
    }));

    res.json({
      totalStudents,
      activeCourses,
      completionRate,
      revenue,
      totalPayments,
      recentPayments
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
};

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      include: {
        enrollments: {
          include: { course: true }
        }
      }
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
};

export const getAttendance = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const students = await prisma.user.findMany({
      where: { role: 'STUDENT', enrollments: { some: {} } },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        enrollments: {
          take: 1,
          orderBy: { enrolledAt: 'desc' },
          select: { course: { select: { id: true, title: true } } }
        },
        attendances: {
          where: { date: today },
          take: 1
        }
      }
    });

    const attendanceList = students.map(student => ({
      id: student.id,
      student: {
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
      },
      status: student.attendances[0]?.status || 'UNMARKED'
    }));

    res.json(attendanceList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
};

export const markAttendance = async (req: Request, res: Response) => {
  try {
    const { studentId, status } = req.body;
    
    if (!studentId || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await prisma.attendance.upsert({
      where: {
        studentId_date: {
          studentId,
          date: today
        }
      },
      update: { status },
      create: {
        studentId,
        date: today,
        status
      }
    });

    res.json(record);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
};

export const getProgress = async (req: Request, res: Response) => {
  try {
    const students = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        enrollments: {
          select: {
            course: {
              select: {
                id: true,
                title: true,
                modules: {
                  select: {
                    chapters: { select: { id: true } }
                  }
                }
              }
            }
          }
        },
        progress: {
          select: {
            chapterId: true,
            completed: true,
            completedAt: true
          }
        }
      }
    });

    const progressData = students.flatMap(student => {
      return student.enrollments.map(enrollment => {
        const course = enrollment.course;
        // Count total chapters in course
        let totalChapters = 0;
        course.modules.forEach(m => totalChapters += m.chapters.length);
        
        // Count completed chapters for this student in this course
        const courseChapterIds = new Set(
          course.modules.flatMap(m => m.chapters.map(c => c.id))
        );
        const completedChapters = student.progress.filter(p => p.completed && courseChapterIds.has(p.chapterId)).length;
        
        const progressPct = totalChapters === 0 ? 0 : Math.round((completedChapters / totalChapters) * 100);
        
        // Find most recent completed chapter date
        let lastActive = 'Never';
        const recentProgress = student.progress
          .filter(p => courseChapterIds.has(p.chapterId) && p.completedAt)
          .sort((a, b) => b.completedAt!.getTime() - a.completedAt!.getTime());
          
        if (recentProgress.length > 0) {
          lastActive = recentProgress[0].completedAt!.toLocaleDateString();
        }

        return {
          id: `${student.id}-${course.id}`,
          studentId: student.id,
          studentName: `${student.firstName} ${student.lastName}`,
          email: student.email,
          course: course.title,
          progress: progressPct,
          lastActive
        };
      });
    });

    res.json(progressData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
};

export const assignCourse = async (req: Request, res: Response) => {
  try {
    const { studentId, courseId } = req.body;
    
    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'studentId and courseId are required' });
    }

    const existing = await prisma.enrollment.findFirst({
      where: { studentId, courseId }
    });

    if (existing) {
      return res.status(400).json({ error: 'Student is already enrolled in this course' });
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        studentId,
        courseId
      },
      include: {
        course: true
      }
    });

    res.status(201).json(enrollment);
  } catch (error) {
    console.error('Failed to assign course:', error);
    res.status(500).json({ error: 'Failed to assign course' });
  }
};
export const toggleAccountStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id } });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isActive: !user.isActive }
    });

    res.json({ message: `User account has been ${updatedUser.isActive ? 'activated' : 'suspended'}`, isActive: updatedUser.isActive });
  } catch (error) {
    console.error('Failed to toggle account status:', error);
    res.status(500).json({ error: 'Failed to toggle account status' });
  }
};

import bcrypt from 'bcrypt';

export const resetUserPassword = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ error: 'New password is required' });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await prisma.user.update({
      where: { id },
      data: { passwordHash }
    });

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Failed to reset password:', error);
    res.status(500).json({ error: 'Failed to reset password' });
  }
};

export const getFees = async (req: Request, res: Response) => {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        student: { select: { firstName: true, lastName: true, email: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch fees' });
  }
};

export const recordFee = async (req: Request, res: Response) => {
  try {
    const { studentId, title, amount } = req.body;
    
    if (!studentId || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const payment = await prisma.payment.create({
      data: {
        studentId,
        title: title || "General Fee",
        amount: parseFloat(amount),
        status: 'PENDING'
      },
      include: {
        student: { select: { firstName: true, lastName: true, email: true } }
      }
    });
    
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to record fee payment' });
  }
};

export const markPaymentAsPaid = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payment = await prisma.payment.update({
      where: { id },
      data: {
        status: 'PAID',
        paymentDate: new Date()
      }
    });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark payment as paid' });
  }
};
