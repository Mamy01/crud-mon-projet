// src/products/dto/create-product.dto.ts
import { IsString, IsNotEmpty, IsNumber, IsPositive, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsPositive() // Assure que le prix est un nombre positif
  price: number;

  @IsNumber()
  stock: number;
}
