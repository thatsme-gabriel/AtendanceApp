import { Inject, Injectable } from '@nestjs/common';
import { CreateDeveloperDto } from './dto/create-developer.dto';
import { UpdateDeveloperDto } from './dto/update-developer.dto';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { Developer } from './entities/developer.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class DevelopersService {

  constructor(
    @InjectRepository(Developer)
    private readonly developerRepository: Repository<Developer>,
  ) {}


  create(createDeveloperDto: CreateDeveloperDto) {
    const developer = this.developerRepository.create(createDeveloperDto);
    return this.developerRepository.save(developer);  
  }

  findAll() {
    return this.developerRepository.find();
  }

  findOne(id: string) {
    return this.developerRepository.findOneBy({id});
  }

  async update(id: string, updateDeveloperDto: UpdateDeveloperDto) {
    const developer = await this.developerRepository.findOneBy({id});
    if (!developer) {
      return null;
    } else {
      this.developerRepository.merge(developer, updateDeveloperDto);
      return this.developerRepository.save(developer);
    
    }
  }

  async remove(id: string) {
    const developer = await this.developerRepository.findOneBy({id});
    if (!developer) {
      return null;
    } else {
      return this.developerRepository.remove(developer);
    }
  }
}
