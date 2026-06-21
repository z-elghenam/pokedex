import type { State } from "./state.js";

export async function commandMapb(state: State, ..._args: string[]): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  try {
    const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    
    for (const location of locations.results) {
      console.log(location.name);
    }
  } catch (error) {
    console.error(`Error fetching locations: ${error}`);
  }
}
