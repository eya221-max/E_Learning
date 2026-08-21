import { Matiere } from "src/matiere/entities/matiere.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Cours{

@PrimaryGeneratedColumn()
id:Number;
@Column()
title:string;
@Column()
description:string ;
@Column()
ressource:string;

@ManyToOne(()=>Matiere,(matiere)=>matiere.cours)
@JoinColumn({name:"matiereId"})
matiere:Matiere;

}