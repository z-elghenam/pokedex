import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type LocationArea = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  location: {
    name: string;
    url: string;
  };
  names: {
    name: string;
    language: {
      name: string;
      url: string;
    };
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      version: {
        name: string;
        url: string;
      };
      max_chance: number;
      encounter_details: {
        min_level: number;
        max_level: number;
        condition_values: {
          name: string;
          url: string;
        }[];
        chance: number;
        method: {
          name: string;
          url: string;
        };
      }[];
    }[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }[];
  sprites: {
    front_default: string;
    front_shiny: string;
    back_default: string;
    back_shiny: string;
  };
};

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor() {
    this.cache = new Cache(300000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;
    
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      console.log(`[Cache hit] ${url}`);
      return cached;
    }
    
    console.log(`[Cache miss] ${url} - fetching from API`);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.statusText}`);
    }
    const data = await response.json();
    
    this.cache.add(url, data);
    return data;
  }

  async fetchLocationArea(locationName: string): Promise<LocationArea> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    
    const cached = this.cache.get<LocationArea>(url);
    if (cached) {
      console.log(`[Cache hit] ${url}`);
      return cached;
    }
    
    console.log(`[Cache miss] ${url} - fetching from API`);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch location area: ${response.statusText}`);
    }
    const data = await response.json();
    
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName.toLowerCase()}`;
    
    const cached = this.cache.get<Pokemon>(url);
    if (cached) {
      console.log(`[Cache hit] ${url}`);
      return cached;
    }
    
    console.log(`[Cache miss] ${url} - fetching from API`);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }
    const data = await response.json();
    
    this.cache.add(url, data);
    return data;
  }

  stopCache(): void {
    this.cache.stopReapLoop();
  }
}
