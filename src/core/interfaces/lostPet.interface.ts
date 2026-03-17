import { PetSize } from "../enums/petSize.enum";
import { PetSpecies } from "../enums/petSpecies.enum";

export interface LostPetDTo {
    name: string;
    species: PetSpecies;
    breed: string;
    color: string;
    size: PetSize;
    description: string;
    photo_url?: string;
    owner_name: string;
    owner_email: string;
    owner_phone: string;
    lat: number;
    lon: number;
    address: string;
    lost_date: Date;
}