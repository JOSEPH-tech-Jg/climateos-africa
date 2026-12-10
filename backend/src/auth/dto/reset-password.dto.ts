import {
  IsString,
  Length,
  Matches,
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
  @MinLength(10, { message: "Use at least 10 characters" })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: "Include at least one letter and one number",
  })
  @MaxLength(128)
  newPassword: string;
}
