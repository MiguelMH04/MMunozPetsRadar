import { FoundPet } from './entities/foundPet.entity';
import { envs } from "src/config/envs";
import { DataSource, DataSourceOptions } from "typeorm";
import { LostPet } from './entities/lostPet.entity';

export const dataSouerceOptions : DataSourceOptions = {
      type: 'postgres',
      host: envs.DB_HOST,
      port: envs.DB_PORT,
      username: envs.DB_USER,
      password: envs.DB_PASSWORD,
      database: envs.DB_NAME,
      entities: [FoundPet, LostPet],
      migrations: ["dist/core/db/migrations/*"],
      synchronize: false,
      // dataSource TS -- JS
    };

  export const dataSource = new DataSource(dataSouerceOptions);