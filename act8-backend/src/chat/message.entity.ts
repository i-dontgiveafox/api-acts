import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Room } from './room.entity';

@Entity()
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  @Column()
  username: string;

  @ManyToOne(() => Room, room => room.messages)
  room: Room;

  @CreateDateColumn()
  createdAt: Date;
}
