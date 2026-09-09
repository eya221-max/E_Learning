import { Cours } from 'src/cours/entities/cours.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Matiere {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: String;
  @Column()
  description: String;

  @OneToMany(()=>Cours,(cours)=>cours.matiere,{cascade:true})
  cours :Cours[];
}
