import { BadRequestException, Injectable } from '@nestjs/common';
import { PasswordService } from '../password/password.service';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../dto/create-user-dto';
import { LoginResponse } from '../interfaces/login.response';
import { User } from '../user.entity/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly passwordService: PasswordService,
  ) {}
  public async register(user: CreateUserDto): Promise<LoginResponse> {
    const existingUser = await this.userService.findOnByEmail(user.email);
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }
    const newUser = await this.userService.create(user);
    return new LoginResponse({ accessToken: this.generateToken(newUser) });
  }
  public async login(email: string, password: string): Promise<LoginResponse> {
    const user = await this.userService.findOnByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    const isPasswordValid = await this.passwordService.comparePassword(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new BadRequestException('Invalid password');
    }
    const token = this.generateToken(user);
    return new LoginResponse({ accessToken: token });
  }
  private generateToken(user: User): string {
    const payload = { email: user.email, sub: user.id, roles: user.roles };
    return this.jwtService.sign(payload);
  }
}
