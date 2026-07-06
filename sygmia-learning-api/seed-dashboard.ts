import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding dashboard data...');
  
  // Find a student
  const student = await prisma.user.findFirst({
    where: { role: 'STUDENT' }
  });

  if (!student) {
    console.log('No student found. Aborting.');
    return;
  }

  // Create a notification
  await prisma.notification.create({
    data: {
      studentId: student.id,
      title: 'New Assignment',
      message: 'Node.js Auth API has been published for review.',
      status: 'PENDING'
    }
  });

  // Create an upcoming live session
  const date = new Date();
  date.setDate(date.getDate() + 2); // 2 days from now

  await prisma.liveSession.create({
    data: {
      title: 'Advanced React Session',
      date: date,
      startTime: '11:00 AM',
      endTime: '12:30 PM',
      mentorName: 'Pritam',
      meetLink: 'https://meet.google.com/abc-xyz-123'
    }
  });

  console.log('Dashboard seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
