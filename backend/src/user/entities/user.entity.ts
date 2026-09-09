import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  fullname: string;
  @Column()
  email: string;
  @Column()
  password: string;
  @Column()
  adresse: string;
  @Column()
  numberphone: string;
  @Column({nullable:true})
  photo: string;

  @Column({type:"enum", enum:['admin','student','teacher'], default:'student'}) // par defaut etudiant houwa ili bech yamil inscription
  role: string;

}
