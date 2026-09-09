import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cours } from './entities/cours.entity';
import { Repository } from 'typeorm';
import { CreatecoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { Matiere } from 'src/matiere/entities/matiere.entity';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours) private coursRepository: Repository<Cours>,
    @InjectRepository(Matiere) private matiereRepository: Repository<Matiere>,
  ) {}
  async create(createcoursDto: CreatecoursDto) {
    const matiere = await this.matiereRepository.findOne({
      where: { id: createcoursDto.matiere },
    });
    if (!matiere) {
      throw new NotFoundException('matiere not found');
    }
    const newcours = this.coursRepository.create({
      title: createcoursDto.title,
      description: createcoursDto.description,
      ressource: createcoursDto.ressource,
      matiere: matiere,
    });
    return await this.coursRepository.save(newcours);
  }
  async findAll() {
    return await this.coursRepository.find({ relations: { matiere: true } });
  }
  async findByid(id: number) {
    return await this.coursRepository.findOne({
      where: { id },
      relations: { matiere: true },
    });
  }
  async Update(id: number, updatecoursDto: UpdateCoursDto) {
    const matiere = await this.matiereRepository.findOne({
      where: { id: updatecoursDto.matiere },
    });
    if (!matiere) {
      throw new NotFoundException('matiere not found');
    }
    const updatecours = await this.coursRepository.preload({
      id,
      title: updatecoursDto.title,
      description: updatecoursDto.description,
      ressource: updatecoursDto.ressource,
      matiere: matiere,
    });
    if (!updatecours) {
      throw new NotFoundException('cours not found ');
    }
    return await this.coursRepository.save(updatecours);
  }
  async remove(id: number) {
    const removecours = await this.coursRepository.findOne({ where: { id } });
    if (!removecours) {
      throw new NotFoundException('cours not found ');
    }
    return await this.coursRepository.delete(id);
  }
}
