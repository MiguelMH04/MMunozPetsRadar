import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm/dist/common/typeorm.decorators';
import { LostPet } from 'src/core/db/entities/lostPet.entity';
import { LostPetDTo } from 'src/core/interfaces/lostPet.interface';
import { Point } from 'typeorm';
import { Repository } from 'typeorm/repository/Repository.js';

@Injectable()
export class LostpetsService {
    constructor(
        @InjectRepository(LostPet) 
        private readonly lostPetRepository: Repository<LostPet>,
    ) {}

    async createLostPet(lostPet: LostPetDTo): Promise<LostPet> {
        const location: Point = {
            type: 'Point',
            coordinates: [lostPet.lon, lostPet.lat],
        };
        const newLostPet = this.lostPetRepository.create({
            ...lostPet,
            location,
        });
        return await this.lostPetRepository.save(newLostPet);
    }
}
