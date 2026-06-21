#!/bin/bash
{
  echo "map"
  echo "map"
  echo "mapb"
  echo "exit"
} | node dist/main.js | tee repl.log
