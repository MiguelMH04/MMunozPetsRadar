import { Body, Controller, Get, Post } from '@nestjs/common';
import { FoundpetsService } from './foundpets.service';


@Controller('found-pets')
export class FoundpetsController {
    constructor(private readonly foundpetsService: FoundpetsService) {}

    @Get()
    async getFoundPets() {
        return await this.foundpetsService.getFoundPets();
    }

    @Post()
    async createFoundPet(@Body() foundPet: any) {
        return await this.foundpetsService.createFoundPet(foundPet);
    }
}