import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function run() {
  const student = await prisma.user.findFirst({ where: { role: 'STUDENT' }});
  if (!student) return;

  let course = await prisma.course.findFirst();
  if (!course) {
    const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
    course = await prisma.course.create({
      data: {
        title: 'Full Stack Web Development',
        description: 'Learn MERN stack',
        instructorId: admin!.id
      }
    });
  }

  const enrollment = await prisma.enrollment.findFirst({ where: { studentId: student.id } });
  if (!enrollment) {
    await prisma.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
      }
    });
    console.log(`Enrolled student ${student.email} in course ${course.title}`);
  } else {
    console.log(`Student already enrolled.`);
  }
}
run();
