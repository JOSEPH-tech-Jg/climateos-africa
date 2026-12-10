import { Type } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";

const COUNTRIES = ["KE", "UG", "TZ", "RW", "ET"] as const;

export class RegisterDto {
  @IsString()
  @Length(2, 120)
  fullName: string;

  @IsEmail()
  @MaxLength(254)
  email: string;

  @IsString()
  @Matches(/^(\+?254|0)?[17]\d{8}$/, {
    message: "Enter a valid Kenyan phone number, for example 0712 345 678",
  })
  phone: string;

  @IsString()
  @MinLength(10, { message: "Use at least 10 characters" })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: "Include at least one letter and one number",
  })
  @MaxLength(128)
  password: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  county?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  crop?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100000)
  farmSizeHa?: number;

  @IsOptional()
  @IsIn(COUNTRIES)
  country?: (typeof COUNTRIES)[number];

  @IsOptional()
  @IsIn(["en", "sw"])
  language?: "en" | "sw";

  @IsBoolean()
  consent: boolean;

  @IsBoolean()
  acceptedTerms: boolean;
}
