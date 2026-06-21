import { describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("should add and get items", () => {
    const cache = new Cache(10000);
    cache.add("key1", "value1");
    cache.add("key2", 42);
    cache.add("key3", { foo: "bar" });

    expect(cache.get<string>("key1")).toBe("value1");
    expect(cache.get<number>("key2")).toBe(42);
    expect(cache.get<{ foo: string }>("key3")).toEqual({ foo: "bar" });
    expect(cache.get<string>("nonexistent")).toBeUndefined();
    cache.stopReapLoop();
  });

  test("should check if key exists", () => {
    const cache = new Cache(10000);
    cache.add("key1", "value1");
    
    expect(cache.has("key1")).toBe(true);
    expect(cache.has("nonexistent")).toBe(false);
    cache.stopReapLoop();
  });

  test("should return correct size", () => {
    const cache = new Cache(10000);
    expect(cache.size()).toBe(0);
    
    cache.add("key1", "value1");
    cache.add("key2", "value2");
    expect(cache.size()).toBe(2);
    cache.stopReapLoop();
  });

  test("should reap old entries", async () => {
    // Use a very short interval for testing
    const cache = new Cache(50);
    
    cache.add("key1", "value1");
    cache.add("key2", "value2");
    expect(cache.size()).toBe(2);
    
    // Wait for entries to expire (wait longer than the interval)
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // The cache should have reaped the old entries
    expect(cache.size()).toBe(0);
    expect(cache.get("key1")).toBeUndefined();
    expect(cache.get("key2")).toBeUndefined();
    
    cache.stopReapLoop();
  });

  test("should stop reap loop", () => {
    const cache = new Cache(100);
    cache.stopReapLoop();
    // Should not throw any errors
    expect(true).toBe(true);
  });

  test("should handle multiple entries with same key", () => {
    const cache = new Cache(10000);
    cache.add("key1", "value1");
    cache.add("key1", "value2");
    
    expect(cache.get<string>("key1")).toBe("value2");
    expect(cache.size()).toBe(1);
    cache.stopReapLoop();
  });

  test("should not reap entries that are still fresh", async () => {
    const cache = new Cache(1000);
    
    cache.add("key1", "value1");
    cache.add("key2", "value2");
    expect(cache.size()).toBe(2);
    
    // Wait less than the interval
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Entries should still be there
    expect(cache.size()).toBe(2);
    expect(cache.get("key1")).toBe("value1");
    expect(cache.get("key2")).toBe("value2");
    
    cache.stopReapLoop();
  });
});
