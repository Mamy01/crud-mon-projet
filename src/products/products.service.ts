// src/products/products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  // CREATE
  create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  // READ ALL
  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  // READ ONE
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Le produit avec l'ID #${id} n'a pas été trouvé.`);
    }
    return product;
  }

  // UPDATE
  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productRepository.preload({
      id: id,
      ...updateProductDto,
    });
    if (!product) {
      throw new NotFoundException(`Impossible de mettre à jour le produit avec l'ID #${id}. Non trouvé.`);
    }
    return this.productRepository.save(product);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const product = await this.findOne(id); // Réutilise findOne pour la vérification
    await this.productRepository.remove(product);
  }
}
