import { Body, Controller, Get, Post } from '@nestjs/common';
import { LostpetsService } from './lostpets.service';

@Controller('lost-pets')
export class LostpetsController {

    constructor(private readonly lostpetsService: LostpetsService) {}

    @Post()
    async createLostPet(@Body() lostPetDto: any) {
        return await this.lostpetsService.createLostPet(lostPetDto);
    }
    @Get()
    async getLostPets() {
        return await this.lostpetsService.getLostPets();
    }
}
