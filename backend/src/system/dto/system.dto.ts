import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from "class-validator";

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
