import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private userRepository:Repository<User>){}
  async create(createUserDto: CreateUserDto) {
    const newuser = this.userRepository.create(createUserDto)

    return await this.userRepository.save(newuser);
  }

  async findAll() {
    return await this.userRepository.find();
  }

   async findOne(id: number) {
    return await this.userRepository.find({where:{id}});
  }

  async update(id: number, updateUserDto: UpdateUserDto ) {
    const updateuser = await this.userRepository.preload({id,...updateUserDto})
    if(!updateuser)
    throw new NotFoundException ("user NotFound");

     return await this.userRepository.save(updateuser)
  }

  async remove(id: number) {
    const removeuser = await this.userRepository.findBy({id})
     if(!removeuser)
    throw new NotFoundException ("user NotFound");

      await this.userRepository.delete(removeuser);
           return ("user deleted successfully")

  }
  async findByEmail(email:string){
    return await this.userRepository.findOneBy({email})

  }
  async save(user:User){
    return await this.userRepository.save(user)
  }
}
