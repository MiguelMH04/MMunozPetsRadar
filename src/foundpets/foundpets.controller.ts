import { Body, Controller, Post } from '@nestjs/common';
import { FoundpetsService } from './foundpets.service';


@Controller('found-pets')
export class FoundpetsController {
    constructor(private readonly foundpetsService: FoundpetsService) {}

    @Post()
    async createFoundPet(@Body() foundPet: any) {
        return await this.foundpetsService.createFoundPet(foundPet);
    }
}