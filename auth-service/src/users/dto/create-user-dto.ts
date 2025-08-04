import { IsEmail, IsNotEmpty, Matches, MinLength } from 'class-validator';
import { Match } from 'shared-utils/common/decorators/match.decorator';
export class CreateUserDto {
  @IsEmail()
  email: string;
  @IsNotEmpty()
  name: string;
  @IsNotEmpty()
  @MinLength(6)
  @Matches(/[A-Z]/, {
    message: 'Password must contain at least 1 uppercase letter',
  })
  @Matches(/[a-z]/, {
    message: 'Password must contain at least 1 lowercase letter',
  })
  @Matches(/\d/, {
    message: 'Password must contain at least 1 number',
  })
  @Matches(/[@$!%*?&]/, {
    message: 'Password must contain at least 1 special character',
  })
  password: string;
  @IsNotEmpty()
  @Match('password', { message: 'Passwords do not match' })
  confirmPassword: string;
}
