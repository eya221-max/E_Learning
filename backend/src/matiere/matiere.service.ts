import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMatiereDto } from './dto/create-matiere.dto';
import { UpdateMatiereDto } from './dto/update-matiere.dto';
import { Matiere } from './entities/matiere.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class MatiereService {
  constructor(@InjectRepository(Matiere) private MatiereRepository:Repository<Matiere>){}
  async create(createMatiereDto: CreateMatiereDto) {
    const newMatiere = this.MatiereRepository.create(createMatiereDto)
    
    return  await this.MatiereRepository.save(newMatiere);
  }

  async findAll() {
    return await this.MatiereRepository.find();
  }

  async findOne(id: number) {
    return await this.MatiereRepository.findOne({where:{id}});
  }

  async update(id: number, updateMatiereDto: UpdateMatiereDto) {
    const updateMatiere = await this.MatiereRepository.preload({id,...updateMatiereDto })
    if(!updateMatiere){
      throw new NotFoundException("matiere Notfound");
    }
    return await this.MatiereRepository.save(updateMatiere);
  }

  async remove(id: number) {
    const removeMatiere = await this.MatiereRepository.findBy({id})
     if(!removeMatiere){
      throw new NotFoundException("matiere Notfound");
    }
     await this.MatiereRepository.delete(removeMatiere);
     return "matiere deleted successfully "
  }
}
