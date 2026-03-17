import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateIncident1773706558534 implements MigrationInterface {
    name = 'CreateIncident1773706558534'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."found_pets_species_enum" AS ENUM('dog', 'cat', 'bird', 'other')`);
        await queryRunner.query(`CREATE TYPE "public"."found_pets_size_enum" AS ENUM('small', 'medium', 'large')`);
        await queryRunner.query(`CREATE TABLE "found_pets" ("id" SERIAL NOT NULL, "species" "public"."found_pets_species_enum" NOT NULL, "breed" character varying, "color" character varying NOT NULL, "size" "public"."found_pets_size_enum" NOT NULL, "description" text NOT NULL, "photo_url" character varying, "finder_name" character varying NOT NULL, "finder_email" character varying NOT NULL, "finder_phone" character varying NOT NULL, "location" geometry(Point,4326) NOT NULL, "address" character varying NOT NULL, "found_date" TIMESTAMP NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT NOW(), "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(), CONSTRAINT "PK_1e8aeb0b37dd97bfce972552b8d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."lost_pets_species_enum" AS ENUM('dog', 'cat', 'bird', 'other')`);
        await queryRunner.query(`CREATE TYPE "public"."lost_pets_size_enum" AS ENUM('small', 'medium', 'large')`);
        await queryRunner.query(`CREATE TABLE "lost_pets" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "species" "public"."lost_pets_species_enum" NOT NULL, "breed" character varying NOT NULL, "color" character varying NOT NULL, "size" "public"."lost_pets_size_enum" NOT NULL, "description" text NOT NULL, "photo_url" character varying, "owner_name" character varying NOT NULL, "owner_email" character varying NOT NULL, "owner_phone" character varying NOT NULL, "location" geometry(Point,4326) NOT NULL, "address" character varying NOT NULL, "lost_date" TIMESTAMP NOT NULL, "is_active" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT NOW(), "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(), CONSTRAINT "PK_4ba852a354b48000bcb3faaaea5" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "lost_pets"`);
        await queryRunner.query(`DROP TYPE "public"."lost_pets_size_enum"`);
        await queryRunner.query(`DROP TYPE "public"."lost_pets_species_enum"`);
        await queryRunner.query(`DROP TABLE "found_pets"`);
        await queryRunner.query(`DROP TYPE "public"."found_pets_size_enum"`);
        await queryRunner.query(`DROP TYPE "public"."found_pets_species_enum"`);
    }

}
