import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const res = await this.userRepository.save(createUserDto);
    return res;
  }

  async findAll() {
    const users = await this.userRepository.find();
    return users;
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    // Check if user exists first
    const existUser = await this.userRepository.findOneBy({ id });
    
    if (!existUser) {
      throw new NotFoundException(`User #${id} not found`);
    }

    // Option 1: Use Object.assign to merge DTO into existing entity (recommended)
    // This updates only the fields provided in updateUserDto
    Object.assign(existUser, updateUserDto);
    
    const updatedUser = await this.userRepository.save(existUser);
    return updatedUser;

    // Option 2: Use update() method (more efficient - single query)
    // await this.userRepository.update(id, updateUserDto);
    // return this.findOne(id);
  }

  async remove(id: number) {
    await this.userRepository.delete(id);
    return `User #${id} deleted`;
  }
}