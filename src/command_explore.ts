import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area name");
    console.log("Usage: explore <location-area>");
    return;
  }

  const locationName = args[0];
  console.log(`Exploring ${locationName}...`);

  try {
    const location = await state.pokeAPI.fetchLocationArea(locationName);
    
    if (location.pokemon_encounters.length === 0) {
      console.log("No Pokemon found in this area.");
      return;
    }

    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (error) {
    console.error(`Error exploring location: ${error}`);
  }
}
