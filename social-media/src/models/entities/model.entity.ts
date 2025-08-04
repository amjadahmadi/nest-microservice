// product.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Models {
  @PrimaryGeneratedColumn('uuid')
  id: number;
  @Column()
  ownerId: string;
  @Column()
  make: string;
  @Column()
  model: string;
  @Column()
  year: string;
  @Column({ nullable: true })
  bodyType: string;
  @Column({ nullable: true })
  price: string;
  @Column({ nullable: true })
  mileage: string;
  @Column({ default: true })
  isNew: boolean;
  @Column('text', { array: true, default: [] })
  exteriorImageUrls: string[];
  @Column('text', { array: true, default: [] })
  interiorImageUrls: string[];
  @CreateDateColumn()
  createdAt: Date;
  @CreateDateColumn()
  updatedAt: Date;
}
