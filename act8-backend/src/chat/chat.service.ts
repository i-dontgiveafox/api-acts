import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';
import { Message } from './message.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepo: Repository<Room>,

    @InjectRepository(Message)
    private readonly msgRepo: Repository<Message>,
  ) {}

  createRoom(name: string) {
  // Save directly with an object — no need to call `create`
  return this.roomRepo.save({ name });
}   

  getRooms() {
    return this.roomRepo.find();
  }

  async addMessage(roomId: number, text: string, username: string) {
  const room = await this.roomRepo.findOne({ where: { id: roomId } });
  if (!room) throw new NotFoundException('Room not found');

  const msg = await this.msgRepo.save({ text, username, room });
  return msg;
}

  getMessages(roomId: number) {
    return this.msgRepo.find({
      where: { room: { id: roomId } },
      order: { createdAt: 'ASC' },
    });
  }
}
