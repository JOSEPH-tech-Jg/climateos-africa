import {
  IsString,
  Length,
  MaxLength,
  MinLength,
} from "class-validator";

export class ForgotPasswordDto {
  @IsString()
  @MinLength(3)
  @MaxLength(254)
  identifier: string;
}

export class ResetPasswordDto {
  @IsString()
  @MinLength(3)
  @MaxLength(254)
  identifier: string;

  @IsString()
  @Length(6, 6)
  code: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  newPassword: string;
}
