import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Controller('health')
export class DbController {
  constructor(private prisma: PrismaService) {}

  // PIng directo a la DB
  @Get('db')
  async db() {
    const [row] = await this.prisma.$queryRaw<{ ok: number }[]>`SELECT 1 AS ok`;
    return { ok: row?.ok === 1 };
  }

  // (opcional) cuenta en tus tablas
  @Get('tables')
  async tables() {
    const [conversations, messages] = await Promise.all([
      this.prisma.conversation.count(),
      this.prisma.message.count(),
    ]);
    return { conversations, messages };
  }
}
