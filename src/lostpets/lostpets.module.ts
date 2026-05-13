import { Module } from '@nestjs/common';
import { LostpetsService } from './lostpets.service';
import { LostpetsController } from './lostpets.controller';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { LostPet } from 'src/core/db/entities/lostPet.entity';
import { EmailModule } from 'src/email/email.module';
import { CacheModule } from 'src/cache/cache.module';

@Module({
  imports: [
    EmailModule,
    TypeOrmModule.forFeature([LostPet]),
    CacheModule,
  ],
  providers: [LostpetsService],
  controllers: [LostpetsController]
})
export class LostpetsModule {}
