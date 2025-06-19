import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Persona {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  rnc: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  area: string;

  @Column({ nullable: true })
  businessName: string;
}
