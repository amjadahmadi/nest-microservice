import { Injectable } from '@nestjs/common';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { Models } from './entities/model.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
@Injectable()
export class ModelsService {
  constructor(
    @InjectRepository(Models)
    private readonly modelsRepository: Repository<Models>,
  ) {}
  create(
    userId: string,
    createModelDto: CreateModelDto,
    files: {
      exterior?: Express.Multer.File[];
      interior?: Express.Multer.File[];
    },
  ): Promise<Models> {
    const model = this.modelsRepository.create({
      ownerId: userId,
      ...createModelDto,
    });

    const exteriorPaths = (files.exterior || []).map(
      (file) => `${file.destination}/${file.filename}`,
    );
    const interiorPaths = (files.interior || []).map(
      (file) => `${file.destination}/${file.filename}`,
    );

    model.exteriorImageUrls = exteriorPaths;
    model.interiorImageUrls = interiorPaths;

    return this.modelsRepository.save(model);
  }

  findAll() {
    return `This action returns all models`;
  }

  findOne(id: number) {
    return `This action returns a #${id} model`;
  }

  update(id: number, updateModelDto: UpdateModelDto) {
    return `This action updates a #${id} model`;
  }

  remove(id: number) {
    return `This action removes a #${id} model`;
  }
}
