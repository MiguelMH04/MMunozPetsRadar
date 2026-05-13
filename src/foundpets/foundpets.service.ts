import { EmailService } from './../email/email.service';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FoundPet } from 'src/core/db/entities/foundPet.entity';
import { LostPet } from 'src/core/db/entities/lostPet.entity';
import { FoundPetDTO } from 'src/core/interfaces/foundPet.interface';
import { Repository } from 'typeorm/repository/Repository.js';
import { generateFoundPetEmailTemplate } from './templates/emailTemplate.template';
import { CacheService } from 'src/cache/cache.service';
import { logger } from 'src/config/logger';

const CACHE_KEY_FOUND_PETS = 'found-pets:all';

@Injectable()
export class FoundpetsService {

  constructor(
    @InjectRepository(FoundPet)
    private readonly foundPetRepository: Repository<FoundPet>,
    @InjectRepository(LostPet)
    private readonly lostPetRepository: Repository<LostPet>,
    private readonly emailService: EmailService,
    private readonly cacheService: CacheService,
  ) {}

  async getFoundPets(): Promise<FoundPet[]> {
    try {
      logger.info('[FoundPetsService] Consultando found-pets en cache...');
      const cached = await this.cacheService.get<FoundPet[]>(CACHE_KEY_FOUND_PETS);
      if (cached && cached.length > 0) {
        logger.info('[FoundPetsService] Found-pets desde cache');
        return cached;
      }
      logger.info('[FoundPetsService] Trayendo found-pets de la DB...');
      const pets = await this.foundPetRepository.find();
      await this.cacheService.set(CACHE_KEY_FOUND_PETS, pets);
      logger.info(`[FoundPetsService] ${pets.length} mascotas encontradas obtenidas`);
      return pets;
    } catch (error) {
      console.error('[FoundPetsService] Error:', error);
      return [];
    }
  }

  async createFoundPet(foundPet: FoundPetDTO) {
    const newFoundPet = this.foundPetRepository.create({
      species: foundPet.species,
      breed: foundPet.breed,
      color: foundPet.color,
      size: foundPet.size,
      description: foundPet.description,
      photo_url: foundPet.photo_url,
      finder_name: foundPet.finder_name,
      finder_email: foundPet.finder_email,
      finder_phone: foundPet.finder_phone,
      address: foundPet.address,
      found_date: foundPet.found_date,
      location: {
        type: 'Point',
        coordinates: [foundPet.lon, foundPet.lat],
      },
    });
    await this.foundPetRepository.save(newFoundPet);
    await this.cacheService.delete(CACHE_KEY_FOUND_PETS);

    const lostPets = await this.lostPetRepository
      .createQueryBuilder('lost')
      .where(
        `lost.is_active = true
        AND ST_DWithin(
          lost.location::geography,
          ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography,
          500
        )`,
        { lon: foundPet.lon, lat: foundPet.lat },
      )
      .getMany();

    logger.info(`[FoundPetsService] ${lostPets.length} mascotas perdidas en radio de 500m`);

    for (const pet of lostPets) {
      const html = generateFoundPetEmailTemplate(foundPet);

      await this.emailService.sendEmail({
        to: pet.owner_email,
        subject: 'Posible coincidencia con tu mascota perdida',
        html,
      });
    }

    return newFoundPet;
  }
}