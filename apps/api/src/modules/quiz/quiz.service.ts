import { Injectable, NotFoundException } from '@nestjs/common';
import { Quiz, QuizSubmission } from '@prisma/client';

import { QuizRepository } from './quiz.repository';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';

@Injectable()
export class QuizService {
  constructor(private readonly quizRepository: QuizRepository) {}

  async create(dto: CreateQuizDto): Promise<Quiz> {
    return this.quizRepository.create({
      title: dto.title,
      passingScore: dto.passingScore,
      module: { connect: { id: dto.moduleId } },
      questions: {
        create: dto.questions.map((question) => ({
          text: question.text,
          type: question.type,
          options: {
            create: question.options.map((option) => ({
              text: option.text,
              isCorrect: option.isCorrect,
            })),
          },
        })),
      },
    });
  }

  async findOne(id: string) {
    const quiz = await this.quizRepository.findByIdWithQuestions(id);
    if (!quiz) {
      throw new NotFoundException(`Quiz with id ${id} not found`);
    }

    // Strip correct-answer flags so students can't see answers before submitting.
    return {
      ...quiz,
      questions: quiz.questions.map((question) => ({
        ...question,
        options: question.options.map(({ isCorrect: _isCorrect, ...option }) => option),
      })),
    };
  }

  async submit(quizId: string, dto: SubmitQuizDto, userId: string): Promise<QuizSubmission> {
    const quiz = await this.quizRepository.findByIdWithQuestions(quizId);
    if (!quiz) {
      throw new NotFoundException(`Quiz with id ${quizId} not found`);
    }

    const score = this.calculateScore(quiz, dto);

    return this.quizRepository.createSubmission({
      quizId,
      userId,
      score,
    });
  }

  async findSubmissionsForUser(quizId: string, userId: string): Promise<QuizSubmission[]> {
    return this.quizRepository.findSubmissionsByUserAndQuiz(quizId, userId);
  }

  private calculateScore(
    quiz: Awaited<ReturnType<QuizRepository['findByIdWithQuestions']>>,
    dto: SubmitQuizDto,
  ): number {
    if (!quiz || quiz.questions.length === 0) {
      return 0;
    }

    let correctCount = 0;

    for (const question of quiz.questions) {
      const submittedAnswer = dto.answers.find((a) => a.questionId === question.id);
      const correctOptionIds = question.options
        .filter((option) => option.isCorrect)
        .map((option) => option.id)
        .sort();
      const submittedOptionIds = (submittedAnswer?.optionIds ?? []).slice().sort();

      const isCorrect =
        correctOptionIds.length === submittedOptionIds.length &&
        correctOptionIds.every((id, index) => id === submittedOptionIds[index]);

      if (isCorrect) {
        correctCount += 1;
      }
    }

    return Math.round((correctCount / quiz.questions.length) * 100);
  }
}