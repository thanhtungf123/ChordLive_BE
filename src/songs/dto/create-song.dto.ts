import { IsString, IsOptional, IsInt, IsEnum, IsNumber, Min, Max, IsArray } from 'class-validator';
import { Visibility } from '@prisma/client';

export class CreateSongDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  artist?: string;

  @IsString()
  @IsOptional()
  chords?: string;

  @IsString()
  @IsOptional()
  tabs?: string;

  @IsString()
  @IsOptional()
  key?: string;

  @IsString()
  @IsOptional()
  genre?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsInt()
  @Min(1)
  @IsOptional()
  tempo?: number;

  @IsOptional()
  @IsString()
  youtubeUrl?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(9)
  capo?: number;

  @IsString()
  @IsOptional()
  groupId?: string;

  @IsEnum(Visibility)
  @IsOptional()
  visibility?: Visibility;
}
