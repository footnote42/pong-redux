// Unit tests for the Rugby high score: only Rugby games set it (Wayne, 11 Dec 2026).
import assert from 'node:assert/strict';
import { createInitialState, startPlaying, startRugbyMode, endGame } from '../src/game-state.js';

function rugbyGame(mode, left, right) {
  const s = createInitialState(800, 600);
  startRugbyMode(s, mode);
  s.score.left = left;
  s.score.right = right;
  return s;
}

// Rugby (1P): the player's score counts, the CPU's never does
{
  const s = rugbyGame('rugby-single', 14, 21);
  endGame(s, 'right');
  assert.deepEqual(s.highScore, { score: 14, holder: 'Player 1' });
  assert.equal(s.newHighScore, true);
}

// Rugby (2P): the better of the two scores, with who set it
{
  const s = rugbyGame('rugby-versus', 9, 17);
  endGame(s, 'right');
  assert.deepEqual(s.highScore, { score: 17, holder: 'Player 2' });
}

// A lower score leaves the high score alone and isn't flagged as new
{
  const s = rugbyGame('rugby-versus', 20, 3);
  endGame(s, 'left');
  s.score.left = 5; s.score.right = 4;
  endGame(s, 'left');
  assert.deepEqual(s.highScore, { score: 20, holder: 'Player 1' });
  assert.equal(s.newHighScore, false);
}

// Classic games never touch it
{
  for (const mode of ['single', 'versus']) {
    const s = createInitialState(800, 600);
    startPlaying(s, mode);
    s.score.left = 11; s.score.right = 30;
    endGame(s, 'left');
    assert.deepEqual(s.highScore, { score: 0, holder: null }, mode);
    assert.equal(s.newHighScore, false, mode);
  }
}

console.log('high score tests passed');
