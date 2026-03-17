import { EmailService } from './../email/email.service';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FoundPet } from 'src/core/db/entities/foundPet.entity';
import { LostPet } from 'src/core/db/entities/lostPet.entity';
import { FoundPetDTO } from 'src/core/interfaces/foundPet.interface';
import { Repository } from 'typeorm/repository/Repository.js';
import { generateFoundPetEmailTemplate } from './templates/emailTemplate.template';
import { EmailOptions } from 'src/core/interfaces/mail-options';


@Injectable()
export class FoundpetsService {

    constructor(
        @InjectRepository(FoundPet) 
        private readonly foundPetRepository: Repository<FoundPet>,
        @InjectRepository(LostPet)
        private readonly lostPetRepository: Repository<LostPet>,
        private readonly emailService: EmailService,
    ) {}

    async createFoundPet(foundPet: FoundPetDTO) {
        const newFoundPet = this.foundPetRepository.create({ 
            ...foundPet,
            location: {
                type: 'Point',
                coordinates: [foundPet.lon, foundPet.lat],
            },
        });
        await this.foundPetRepository.save(newFoundPet);

        const nearbyLostPets: LostPet[] = await this.lostPetRepository
            .createQueryBuilder('lost_pets')
            .where('lost_pets.is_active = true')
            .andWhere(
                `ST_DWithin(
                    lost_pets.location::geography,
                    ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography,
                    500
                )`,
                { lon: foundPet.lon, lat: foundPet.lat },
            )
            .getMany();

        for (const lostPet of nearbyLostPets) {
            const template = generateFoundPetEmailTemplate(foundPet);
            const option: EmailOptions = {
                to: 'munozhdezmiguel@gmail.com',
                subject: `🐾 PetRadar: Posible coincidencia con ${lostPet.name}`,
                html: template,
            };
            await this.emailService.sendEmail(option);
        }

        return newFoundPet;
    }
}