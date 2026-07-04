import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  findAll() {
    return this.prisma.product.findMany({
      include: {
        user: true,
      },
    });
  }

  async findOne(id: number) {
    const product =
      await this.prisma.product.findUnique({
        where: { id },
        include: {
          user: true,
        },
      });

    if (!product) {
      throw new NotFoundException(
        'Product not found',
      );
    }

    return product;
  }

  create(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: dto,
    });
  }

  async update(
    id: number,
    dto: UpdateProductDto,
  ) {
    await this.findOne(id);

    return this.prisma.product.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.product.delete({
      where: { id },
    });
  }
}