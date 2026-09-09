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

@ManyToOne(()=>Matiere,(matiere)=>matiere.cours,{onDelete:"CASCADE",onUpdate:"CASCADE"}) // bech kif nefsa5 matiere yefsa5 les cours ili 3andha w kif na3ml update yupdate les cours ili 3andha
@JoinColumn({name:"matiereId"})
matiere:Matiere;

}