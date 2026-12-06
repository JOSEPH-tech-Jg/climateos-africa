import { IsIn, IsOptional, IsString, Length, MaxLength, MinLength } from "class-validator";

export class VerifyOtpDto {
  @IsString()
  @MinLength(3)
  @MaxLength(254)
  identifier: string;

  @IsString()
  @Length(6, 6)
  code: string;

  @IsOptional()
  @IsIn(["verify", "reset", "mfa"])
  purpose?: "verify" | "reset" | "mfa";
}
