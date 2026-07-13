import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Course, CourseStatus, UserRole } from '@prisma/client';

import { CourseRepository } from './course.repository';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';

@Injectable()
export class CourseService {
  constructor(private readonly courseRepository: CourseRepository) {}

  async create(dto: CreateCourseDto, instructorId: string): Promise<Course> {
    const slug = this.buildSlug(dto.title);

    return this.courseRepository.create({
      ...dto,
      slug,
      instructorId,
    });
  }

  async findAll(): Promise<Course[]> {
    return this.courseRepository.findManyByStatus(CourseStatus.PUBLISHED);
  }

  async findOne(id: string): Promise<Course> {
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    return course;
  }

  async update(
    id: string,
    dto: UpdateCourseDto,
    user: AuthenticatedUser,
  ): Promise<Course> {
    const course = await this.findOne(id);
    this.assertOwnership(course, user);

    return this.courseRepository.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.courseRepository.remove(id);
  }

  private assertOwnership(course: Course, user: AuthenticatedUser): void {
    const isOwner = course.instructorId === user.id;
    const isAdmin = user.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('You do not have permission to modify this course');
    }
  }

  private buildSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
}
