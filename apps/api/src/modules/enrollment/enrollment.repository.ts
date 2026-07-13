import { Injectable } from '@nestjs/common';
import { Enrollment, Prisma } from '@prisma/client';

import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class EnrollmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.EnrollmentUncheckedCreateInput): Promise<Enrollment> {
    return this.prisma.enrollment.create({ data });
  }

  findByUserAndCourse(userId: string, courseId: string): Promise<Enrollment | null> {
    return this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
  }

  findAllByUser(userId: string): Promise<Enrollment[]> {
    return this.prisma.enrollment.findMany({ where: { userId } });
  }

  findById(id: string): Promise<Enrollment | null> {
    return this.prisma.enrollment.findUnique({ where: { id } });
  }

  remove(id: string): Promise<Enrollment> {
    return this.prisma.enrollment.delete({ where: { id } });
  }
}
