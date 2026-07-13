import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Certificate, UserRole } from '@prisma/client';

import { CertificateRepository } from './certificate.repository';
import { IssueCertificateDto } from './dto/issue-certificate.dto';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';

@Injectable()
export class CertificateService {
  constructor(private readonly certificateRepository: CertificateRepository) {}

  async issue(dto: IssueCertificateDto): Promise<Certificate> {
    const existing = await this.certificateRepository.findByUserAndCourse(
      dto.userId,
      dto.courseId,
    );
    if (existing) {
      throw new ConflictException('Certificate already issued for this user and course');
    }

    return this.certificateRepository.create({
      userId: dto.userId,
      courseId: dto.courseId,
      certificateUrl: dto.certificateUrl,
    });
  }

  async findAllForUser(userId: string): Promise<Certificate[]> {
    return this.certificateRepository.findAllByUser(userId);
  }

  async findOne(id: string, user: AuthenticatedUser): Promise<Certificate> {
    const certificate = await this.certificateRepository.findById(id);
    if (!certificate) {
      throw new NotFoundException(`Certificate with id ${id} not found`);
    }

    this.assertOwnership(certificate, user);
    return certificate;
  }

  private assertOwnership(certificate: Certificate, user: AuthenticatedUser): void {
    const isOwner = certificate.userId === user.id;
    const isAdmin = user.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('You do not have permission to access this certificate');
    }
  }
}
