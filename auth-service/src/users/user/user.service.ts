import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PasswordService } from '../password/password.service';

import { CreateUserDto } from '../dto/create-user-dto';
import { User } from '../user.entity/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly passwordService: PasswordService,
  ) {}

  public async findOnByEmail(email: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { email } });
    return user;
  }
  public async create(user: CreateUserDto): Promise<User> {
    // 1. Hash the password
    user.password = await this.passwordService.hashPassword(user.password);

    // 2. Exclude confirmPassword before saving
    const { confirmPassword, ...userToSave } = user;

    // 3. Save the sanitized user object
    return this.userRepository.save(userToSave);
  }
  public async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
