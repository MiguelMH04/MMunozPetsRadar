import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoundpetsService } from './foundpets.service';
import { FoundpetsController } from './foundpets.controller';
import { FoundPet } from 'src/core/db/entities/foundPet.entity';
import { LostPet } from 'src/core/db/entities/lostPet.entity';
import { EmailModule } from 'src/email/email.module';
import { CacheModule } from 'src/cache/cache.module';

//Se importo Cache Module
@Module({
  imports: [
    TypeOrmModule.forFeature([FoundPet, LostPet]),
    EmailModule,
    CacheModule,
  ],
  providers: [FoundpetsService],
  controllers: [FoundpetsController]
})
export class FoundpetsModule {}