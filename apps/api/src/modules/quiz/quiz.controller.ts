import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

import { QuizService } from './quiz.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../auth/types/authenticated-user.type';

@ApiTags('Quizzes')
@ApiBearerAuth()
@UseGuards(JwtAccessGuard)
@Controller('quizzes')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a quiz for a course module' })
  create(@Body() dto: CreateQuizDto) {
    return this.quizService.create(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a quiz with its questions and options' })
  findOne(@Param('id') id: string) {
    return this.quizService.findOne(id);
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Submit answers for a quiz attempt' })
  submit(
    @Param('id') id: string,
    @Body() dto: SubmitQuizDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.quizService.submit(id, dto, user.id);
  }

  @Get(':id/submissions/me')
  @ApiOperation({ summary: "Get the current user's submissions for a quiz" })
  findMySubmissions(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.quizService.findSubmissionsForUser(id, user.id);
  }
}
