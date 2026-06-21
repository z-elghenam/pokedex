import type { State } from "./state.js";

export async function commandMap(state: State, ..._args: string[]): Promise<void> {
  try {
    const url = state.nextLocationsURL || undefined;
    const locations = await state.pokeAPI.fetchLocations(url);
    
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    
    for (const location of locations.results) {
      console.log(location.name);
    }
  } catch (error) {
    console.error(`Error fetching locations: ${error}`);
  }
}
