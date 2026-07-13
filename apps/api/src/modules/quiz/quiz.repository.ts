import { Injectable } from '@nestjs/common';
import { Prisma, Quiz, QuizSubmission } from '@prisma/client';

import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class QuizRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.QuizCreateInput): Promise<Quiz> {
    return this.prisma.quiz.create({ data });
  }

  findByIdWithQuestions(id: string) {
    return this.prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }

  createSubmission(data: Prisma.QuizSubmissionUncheckedCreateInput): Promise<QuizSubmission> {
    return this.prisma.quizSubmission.create({ data });
  }

  findSubmissionsByUserAndQuiz(quizId: string, userId: string): Promise<QuizSubmission[]> {
    return this.prisma.quizSubmission.findMany({
      where: { quizId, userId },
      orderBy: { submittedAt: 'desc' },
    });
  }
}
