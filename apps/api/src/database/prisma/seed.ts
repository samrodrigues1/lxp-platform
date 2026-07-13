import {
  PrismaClient,
  Prisma,
  UserRole,
  CourseLevel,
  CourseStatus,
  QuestionType,
} from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  const passwordHash = await bcrypt.hash("Password123!", 10);

  // ===========================
  // Users
  // ===========================

  const admin = await prisma.user.upsert({
    where: { email: "admin@lxp.dev" },
    update: {},
    create: {
      email: "admin@lxp.dev",
      password: passwordHash,
      firstName: "Ada",
      lastName: "Admin",
      role: UserRole.ADMIN,
      emailVerified: true,
    },
  });

  const instructor = await prisma.user.upsert({
    where: { email: "instructor@lxp.dev" },
    update: {},
    create: {
      email: "instructor@lxp.dev",
      password: passwordHash,
      firstName: "Ian",
      lastName: "Instructor",
      role: UserRole.INSTRUCTOR,
      emailVerified: true,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@lxp.dev" },
    update: {},
    create: {
      email: "student@lxp.dev",
      password: passwordHash,
      firstName: "Sam",
      lastName: "Student",
      role: UserRole.STUDENT,
      emailVerified: true,
    },
  });

  // ===========================
  // Category
  // ===========================

  const category = await prisma.category.upsert({
    where: { slug: "web-development" },
    update: {},
    create: {
      name: "Web Development",
      slug: "web-development",
    },
  });

  // ===========================
  // Course
  // ===========================

  const existingCourse = await prisma.course.findUnique({
    where: {
      slug: "full-stack-typescript-bootcamp",
    },
  });

  let course;

  if (!existingCourse) {
    course = await prisma.course.create({
      data: {
        title: "Full-Stack TypeScript Bootcamp",
        slug: "full-stack-typescript-bootcamp",
        description:
          "Learn to build enterprise applications using NestJS, Next.js, PostgreSQL and Prisma.",

        instructorId: instructor.id,
        categoryId: category.id,

        level: CourseLevel.INTERMEDIATE,
        status: CourseStatus.PUBLISHED,

        price: new Prisma.Decimal(49.99),

        modules: {
          create: [
            {
              title: "Getting Started",
              order: 1,

              lessons: {
                create: [
                  {
                    title: "Course Introduction",
                    order: 1,
                    durationSeconds: 300,
                    content: "Welcome to the course.",
                  },
                  {
                    title: "Environment Setup",
                    order: 2,
                    durationSeconds: 600,
                    content: "Install Node.js, PostgreSQL and VS Code.",
                  },
                ],
              },

              quizzes: {
                create: [
                  {
                    title: "Getting Started Quiz",
                    passingScore: 70,

                    questions: {
                      create: [
                        {
                          text: "Which language does NestJS primarily use?",

                          type: QuestionType.SINGLE_CHOICE,

                          options: {
                            create: [
                              {
                                text: "TypeScript",
                                isCorrect: true,
                              },
                              {
                                text: "Python",
                                isCorrect: false,
                              },
                              {
                                text: "Go",
                                isCorrect: false,
                              },
                            ],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },

      include: {
        modules: {
          include: {
            lessons: true,
            quizzes: true,
          },
        },
      },
    });
  } else {
    course = await prisma.course.findUniqueOrThrow({
      where: {
        slug: "full-stack-typescript-bootcamp",
      },
      include: {
        modules: {
          include: {
            lessons: true,
            quizzes: true,
          },
        },
      },
    });
  }

  // ===========================
  // Enrollment
  // ===========================

  const enrollment = await prisma.enrollment.upsert({
    where: {
      userId_courseId: {
        userId: student.id,
        courseId: course.id,
      },
    },
    update: {},
    create: {
      userId: student.id,
      courseId: course.id,
      progressPercent: new Prisma.Decimal(25),
    },
  });

  // ===========================
  // Lesson Progress
  // ===========================

  const firstLesson = course.modules[0].lessons[0];

  await prisma.lessonProgress.upsert({
    where: {
      enrollmentId_lessonId: {
        enrollmentId: enrollment.id,
        lessonId: firstLesson.id,
      },
    },
    update: {},
    create: {
      enrollmentId: enrollment.id,
      lessonId: firstLesson.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  });

  console.log("✅ Database seeded successfully!");

  console.table([
    {
      Role: "Admin",
      Email: admin.email,
      Password: "Password123!",
    },
    {
      Role: "Instructor",
      Email: instructor.email,
      Password: "Password123!",
    },
    {
      Role: "Student",
      Email: student.email,
      Password: "Password123!",
    },
  ]);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });