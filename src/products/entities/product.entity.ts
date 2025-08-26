// src/products/entities/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('products') // Nomme explicitement la table 'products'
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 }) // Définit une contrainte de longueur pour la colonne
  name: string;

  @Column('text') // Utilise le type 'text' pour des descriptions plus longues
  description: string;

  @Column('decimal', { precision: 10, scale: 2 }) // Idéal pour les montants monétaires
  price: number;

  @Column('int')
  stock: number;
}
