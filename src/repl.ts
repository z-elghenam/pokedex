import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  if (!input.trim()) return [];
  return input.trim().split(/\s+/).map(word => word.toLowerCase());
}

export function startREPL(state: State): void {
  console.log("Welcome to the Pokedex REPL!");
  console.log("Type your commands and press Enter.");
  console.log("Press Ctrl+C to exit.\n");

  state.rl.prompt();

  state.rl.on("line", async (line: string) => {
    const words = cleanInput(line);
    
    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = state.commands[commandName];
    
    if (command) {
      try {
        await command.callback(state, ...args);
      } catch (error) {
        console.error(`Error executing command: ${error}`);
      }
    } else {
      console.log("Unknown command");
    }
    
    if (state.rl) {
      state.rl.prompt();
    }
  });

  state.rl.on("close", () => {
    console.log("\nGoodbye!");
    process.exit(0);
  });
}
