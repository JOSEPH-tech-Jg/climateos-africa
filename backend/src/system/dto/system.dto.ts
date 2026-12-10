import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { Type } from "class-transformer";
import { ALL_ROLES } from "../../common/roles";

export class ContactDto {
  @IsString()
  @Length(2, 120)
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  subject?: string;

  @IsString()
  @MinLength(5)
  @MaxLength(4000)
  message: string;

  @IsOptional()
  @IsBoolean()
  consent?: boolean;
}

export class DemoRequestDto {
  @IsString()
  @Length(2, 120)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(2, 160)
  organization: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  role?: string;

  @IsOptional()
  @IsIn(["KE", "UG", "TZ", "RW", "ET"])
  country?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  message?: string;
}

export class AnalyticsEventDto {
  @IsString()
  @Length(1, 120)
  name: string;

  @IsOptional()
  @IsObject()
  properties?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  sessionId?: string;
}

export class ConsentDto {
  @IsString()
  @MaxLength(80)
  kind: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  version?: string;

  @IsBoolean()
  granted: boolean;
}

/**
 * Operator-created pilot account. The operator supplies the identity and role;
 * the API generates the temporary password and returns it once.
 */
export class ProvisionUserDto {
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

  @IsIn(ALL_ROLES)
  role: string;

  @IsOptional()
  @IsIn(["KE", "UG", "TZ", "RW", "ET"])
  country?: string;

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
}
