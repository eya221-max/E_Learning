import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";

export class CreatecoursDto{

@ApiProperty()
@IsString()
@IsNotEmpty()
@MaxLength(20)
title:string;

 @ApiProperty()
@IsString()
@IsNotEmpty()
@MaxLength(30)
description:string;

@ApiProperty()
@IsString()
@IsNotEmpty()
ressource:string;

@ApiProperty()
@IsNumber()
matiere:number;
}