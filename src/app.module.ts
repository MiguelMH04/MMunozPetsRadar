import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmailModule } from './email/email.module';
import { LostpetsModule } from './lostpets/lostpets.module';
import { FoundpetsModule } from './foundpets/foundpets.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSouerceOptions } from './core/db/data-source';
import { CacheModule } from './cache/cache.module';

@Module({
  imports: [EmailModule, LostpetsModule, FoundpetsModule, TypeOrmModule.forRoot(dataSouerceOptions), CacheModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
