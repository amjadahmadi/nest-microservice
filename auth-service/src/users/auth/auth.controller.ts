import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Post,
  SerializeOptions,
  UseInterceptors,
  HttpCode,
  HttpStatus,
  Get,
  Request,
  NotFoundException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { Public } from 'shared-utils/common/decorators/public.decorator';
import { LoginResponse } from '../interfaces/login.response';
import { CreateUserDto } from '../dto/create-user-dto';
import { User } from '../user.entity/user.entity';
import { AuthRequest } from '../interfaces/auth.request';
@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
@SerializeOptions({ strategy: 'excludeAll' })
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  @Public()
  async register(@Body() createUserDto: CreateUserDto): Promise<LoginResponse> {
    console.log({createUserDto})
    return await this.authService.register(createUserDto);
  }

  @Post('login')
  @Public()
  @HttpCode(HttpStatus.OK)
  async login(
    @Body('email') email: string,
    @Body('password') password: string,
  ): Promise<LoginResponse> {
    return await this.authService.login(email, password);
  }
  @Get('/profile')
  async profile(@Request() request: AuthRequest): Promise<User> {
    const user = await this.userService.findOne(request.user.sub);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
