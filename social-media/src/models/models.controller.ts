import {
  Controller,
  Post,
  Body,
  UploadedFiles,
  UseInterceptors,
  Request,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ModelsService } from './models.service';
import { CreateModelDto } from './dto/create-model.dto';
import { createMulterStorage } from '../utils/multer-helper';
import { AuthRequest } from './interfaces/auth.request';

@Controller('models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Post('create')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'exterior', maxCount: 10 },
        { name: 'interior', maxCount: 10 },
      ],
      {
        storage: createMulterStorage('modelsPic'),
      },
    ),
  )
  async createModel(
    @Body() createModelDto: CreateModelDto,
    @UploadedFiles()
    files: {
      exterior?: Express.Multer.File[];
      interior?: Express.Multer.File[];
    },
    @Request() request: AuthRequest
  ) {
    const userId = request.user?.sub; // ✅ Get userId from request
    return this.modelsService.create(userId, createModelDto, files);
  }
}
