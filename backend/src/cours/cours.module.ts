import { Module } from '@nestjs/common';
import { CoursService } from './cours.service';
import { CoursController } from './cours.controller';
import { TypeORMError } from 'typeorm';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cours } from './entities/cours.entity';
import { Matiere } from 'src/matiere/entities/matiere.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cours]),TypeOrmModule.forFeature([Matiere])],
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}
