// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { Product } from './products/entities/product.entity'; // <-- importe ton entité

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',        // <-- ton user PostgreSQL
      password: '902000',          // <-- ton mot de passe PostgreSQL
      database: 'products_db',
      entities: [Product],         // <-- ajoute ton entité ici
      synchronize: true,           // auto-crée/modifie la table en dev
    }),
    ProductsModule,                 // <-- ajoute ton module produit
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

