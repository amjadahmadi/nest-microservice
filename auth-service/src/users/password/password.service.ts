import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
@Injectable()
export class PasswordService {
  private readonly SALT_ROUNDS = 10;

  public async hashPassword(password: string): Promise<string> {
    console.log('Hashing password:', password); // DEBUG LOG
    return await bcrypt.hash(password, this.SALT_ROUNDS);
  }
  public async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
}
