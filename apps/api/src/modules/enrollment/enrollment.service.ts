import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Enrollment, UserRole } from '@prisma/client';

import { EnrollmentRepository } from './enrollment.repository';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';

@Injectable()
export class EnrollmentService {
  constructor(private readonly enrollmentRepository: EnrollmentRepository) {}

  async create(dto: CreateEnrollmentDto, userId: string): Promise<Enrollment> {
    const existing = await this.enrollmentRepository.findByUserAndCourse(
      userId,
      dto.courseId,
    );
    if (existing) {
      throw new ConflictException('Already enrolled in this course');
    }

    return this.enrollmentRepository.create({
      userId,
      courseId: dto.courseId,
    });
  }

  async findAllForUser(userId: string): Promise<Enrollment[]> {
    return this.enrollmentRepository.findAllByUser(userId);
  }

  async findOne(id: string, user: AuthenticatedUser): Promise<Enrollment> {
    const enrollment = await this.enrollmentRepository.findById(id);
    if (!enrollment) {
      throw new NotFoundException(`Enrollment with id ${id} not found`);
    }

    this.assertOwnership(enrollment, user);
    return enrollment;
  }

  async remove(id: string, user: AuthenticatedUser): Promise<void> {
    const enrollment = await this.findOne(id, user);
    await this.enrollmentRepository.remove(enrollment.id);
  }

  private assertOwnership(enrollment: Enrollment, user: AuthenticatedUser): void {
    const isOwner = enrollment.userId === user.id;
    const isAdmin = user.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('You do not have permission to access this enrollment');
    }
  }
}
