import { Injectable } from '@nestjs/common';
import { Course, CourseStatus, Prisma } from '@prisma/client';

import { PrismaService } from '../../database/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(
    data: CreateCourseDto & { slug: string; instructorId: string },
  ): Promise<Course> {
    return this.prisma.course.create({ data });
  }

  findManyByStatus(status: CourseStatus): Promise<Course[]> {
    return this.prisma.course.findMany({ where: { status } });
  }

  findById(id: string): Promise<Course | null> {
    return this.prisma.course.findUnique({ where: { id } });
  }

  update(id: string, data: UpdateCourseDto): Promise<Course> {
    return this.prisma.course.update({ where: { id }, data });
  }

  remove(id: string): Promise<Course> {
    return this.prisma.course.delete({ where: { id } });
  }
}
