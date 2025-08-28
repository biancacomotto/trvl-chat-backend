import { Injectable, HttpException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { $Enums } from '@prisma/client';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  private async askGemini(prompt: string): Promise<string> {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return `Echo: ${prompt}`; // fallback si aún no pusiste la key

    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    try {
      const res = await model.generateContent(prompt);
      return res.response.text();
    } catch (err: unknown) {
      // sacar el status sin usar "any" explícito
      const e = err as { status?: number; response?: { status?: number } };
      const status = e?.status ?? e?.response?.status ?? 500;

      const msg =
        status === 429
          ? 'Límite de uso alcanzado (429). Probá de nuevo más tarde.'
          : 'Error llamando a Gemini.';

      throw new HttpException(msg, status);
    }
  }

  async getHistory(conversationId: string) {
    return this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async sendMessage(conversationId: string, content: string) {
    await this.prisma.conversation.upsert({
      where: { id: conversationId },
      update: {},
      create: { id: conversationId },
    });

    await this.prisma.message.create({
      data: {
        conversationId,
        role: $Enums.MessageRole.user,
        content,
      },
    });

    const reply = await this.askGemini(content);

    const saved = await this.prisma.message.create({
      data: {
        conversationId,
        role: $Enums.MessageRole.assistant,
        content: reply,
      },
    });

    return saved; // el front puede pedir historial luego con GET
  }
}
