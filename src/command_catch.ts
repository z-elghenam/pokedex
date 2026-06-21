import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name");
    console.log("Usage: catch <pokemon-name>");
    return;
  }

  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    
    const baseExp = pokemon.base_experience;
    const catchRate = Math.max(0.05, Math.min(0.95, (600 - baseExp) / 600 * 0.8 + 0.1));
    const random = Math.random();
    
    if (random < catchRate) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.error(`Error catching Pokemon: ${error}`);
  }
}
