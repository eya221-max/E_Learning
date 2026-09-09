import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { MatiereService } from './matiere.service';
import { CreateMatiereDto } from './dto/create-matiere.dto';
import { UpdateMatiereDto } from './dto/update-matiere.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('matiere')
export class MatiereController {
  constructor(private readonly matiereService: MatiereService) {}
   @ApiBearerAuth("accesstoken") // bech nejem ntesty ala swagger
  @UseGuards(AuthGuard("jwt"))
  @Post()
  create(@Body() createMatiereDto: CreateMatiereDto) {
    return this.matiereService.create(createMatiereDto);
  }

  @Get()
  findAll() {
    return this.matiereService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matiereService.findOne(+id);
  }
  @ApiBearerAuth("accesstoken")
  @UseGuards(AuthGuard("jwt"))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMatiereDto: UpdateMatiereDto) {
    return this.matiereService.update(+id, updateMatiereDto);
  }
  
    @ApiBearerAuth("accesstoken")
  @UseGuards(AuthGuard("jwt"))  //hethi tamil protection ken utilisateur connecté yejem ye5demha heki methode 
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matiereService.remove(+id);
  }
}
