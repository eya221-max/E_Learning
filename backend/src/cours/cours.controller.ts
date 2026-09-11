import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CoursService } from './cours.service';
import { CreatecoursDto } from './dto/create-cours.dto';
import { get } from 'http';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}
  //Configuration of swagger for file upload
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        ressource: { type: 'string', format: 'binary' },
        description: { type: 'string' },
        matiere:{type:'number'},
      },
    },
  })
  @ApiConsumes('multipart/form-data') //file config / or image config
  @UseInterceptors(
    FileInterceptor('ressource', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  @Post('/AddCours')
  createCours(@Body() createcoursDto: CreatecoursDto , @UploadedFile() file:Express.Multer.File)
 {
  if(file){
    createcoursDto.ressource=file.filename;
  }
    return this.coursService.create(createcoursDto);
  }

  @Get('/findAll')
  findAll() {
    return this.coursService.findAll();
  }
  @Get('/FindByid/:id')
  findByid(@Param('id') id: number) {
    return this.coursService.findByid(id);
  }

   //Configuration of swagger for file upload
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        ressource: { type: 'string', format: 'binary' },
        description: { type: 'string' },
        matiere:{type:'number'},
      },
    },
  })
  @ApiConsumes('multipart/form-data') //file config / or image config
  @UseInterceptors(
    FileInterceptor('ressource', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
 @Patch('/Update/:id') update( @Body() updateCoursDto: UpdateCoursDto, @Param('id') id: number, @UploadedFile() file: Express.Multer.File, ) 
 { 
  console.log('ID :', id); 
  console.log('DTO :', updateCoursDto);
   console.log('FILE :', file); 
  if (file) {
     updateCoursDto.ressource = file.filename; }
  return this.coursService.Update(+id, updateCoursDto); 
}
  @Delete('/delete/:id')
  remove(@Param('id') id: number) {
    return this.coursService.remove(id);
  }
}
