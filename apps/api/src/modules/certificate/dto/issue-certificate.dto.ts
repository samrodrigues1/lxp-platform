import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID } from 'class-validator';

export class IssueCertificateDto {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ example: 'f1e2d3c4-b5a6-7890-abcd-ef1234567890' })
  @IsUUID()
  courseId!: string;

  @ApiProperty({ example: 'https://cdn.example.com/certificates/cert-123.pdf', required: false })
  @IsOptional()
  @IsString()
  certificateUrl?: string;
}
