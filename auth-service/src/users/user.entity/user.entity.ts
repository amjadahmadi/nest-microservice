import { Expose } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Role } from 'shared-utils/common/enums/role.enum';
@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;
  @Expose()
  @Column({ type: 'text', unique: true })
  email: string;
  @Column({ nullable: false })
  password: string;
  @CreateDateColumn()
  createdAt: Date;
  @UpdateDateColumn()
  updatedAt: Date;
  @Expose()
  @Column('text', { array: true, default: [Role.USER] })
  roles: Role[];
}
