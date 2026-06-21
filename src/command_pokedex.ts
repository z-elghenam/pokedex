import type { State } from "./state.js";

export async function commandPokedex(state: State, ..._args: string[]): Promise<void> {
  const caughtPokemon = Object.keys(state.pokedex);
  
  if (caughtPokemon.length === 0) {
    console.log("Your Pokedex is empty. Go catch some Pokemon!");
    return;
  }
  
  console.log("Your Pokedex:");
  for (const name of caughtPokemon) {
    console.log(` - ${name}`);
  }
}
