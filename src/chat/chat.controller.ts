import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('conversations/:id/messages')
export class ChatController {
  constructor(private readonly chat: ChatService) {}

  @Get()
  history(@Param('id') id: string) {
    return this.chat.getHistory(id);
  }

  @Post()
  async send(@Param('id') id: string, @Body('content') content: string) {
    return this.chat.sendMessage(id, content ?? '');
  }
}
