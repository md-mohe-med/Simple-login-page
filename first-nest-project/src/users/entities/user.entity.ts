import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;
}

export class payments{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    value: number;

    @Column()
    currency: string;

} 