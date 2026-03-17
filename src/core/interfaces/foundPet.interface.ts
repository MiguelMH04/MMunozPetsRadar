import { PetSize } from "../enums/petSize.enum";
import { PetSpecies } from "../enums/petSpecies.enum";

export interface FoundPetDTO {
    species: PetSpecies;
    breed?: string;
    color: string;
    size: PetSize;
    description: string;
    photo_url?: string;
    finder_name: string;
    finder_email: string;
    finder_phone: string;
    lat: number;
    lon: number;
    address: string;
    found_date: Date;
}