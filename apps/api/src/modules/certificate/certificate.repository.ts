import { Injectable } from '@nestjs/common';
import { Certificate, Prisma } from '@prisma/client';

import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class CertificateRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.CertificateUncheckedCreateInput): Promise<Certificate> {
    return this.prisma.certificate.create({ data });
  }

  findByUserAndCourse(userId: string, courseId: string): Promise<Certificate | null> {
    return this.prisma.certificate.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
  }

  findAllByUser(userId: string): Promise<Certificate[]> {
    return this.prisma.certificate.findMany({ where: { userId } });
  }

  findById(id: string): Promise<Certificate | null> {
    return this.prisma.certificate.findUnique({ where: { id } });
  }
}
