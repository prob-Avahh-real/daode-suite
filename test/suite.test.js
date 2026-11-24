import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildSuite, SUITE_META, movementCount, getMovement } from '../src/suite.js';
import { expandPattern, degreeToMidi, degreeToSemitone } from '../src/theory.js';

describe('theory', () => {
  it('maps pentatonic degrees to semitones', () => {
    assert.equal(degreeToSemitone(1), 0);
    assert.equal(degreeToSemitone(2), 2);
    assert.equal(degreeToSemitone(3), 4);
    assert.equal(degreeToSemitone(5), 7);
    assert.equal(degreeToSemitone(6), 9);
  });

  it('expands patterns with rests', () => {
    const { notes, totalBeats } = expandPattern(
      [
        [1, 2],
        [0, 1],
        [3, 1, 1],
      ],
      60
    );
    assert.equal(totalBeats, 4);
    assert.equal(notes.length, 2);
    assert.equal(notes[0].midi, 60);
    assert.equal(notes[0].beat, 0);
    assert.equal(notes[1].midi, degreeToMidi(60, 3, 1));
    assert.equal(notes[1].beat, 3);
  });
});

describe('suite', () => {
  it('has seven movements', () => {
    assert.equal(movementCount(), 7);
    assert.equal(buildSuite().length, 7);
    assert.equal(SUITE_META.movements, 7);
  });

  it('each movement has melody, tempo, and epigraph', () => {
    for (const m of buildSuite()) {
      assert.ok(m.melody.length > 0, `${m.id} melody`);
      assert.ok(m.tempo > 0);
      assert.ok(m.durationSec > 0);
      assert.ok(m.epigraph.length > 0);
      assert.ok(m.chapter >= 1 && m.chapter <= 81);
      assert.ok(m.drones.length >= 1);
    }
  });

  it('wraps movement index', () => {
    const last = getMovement(-1);
    assert.equal(last.id, 'xi');
    assert.equal(getMovement(7).id, 'xuan');
  });

  it('follows 玄水朴虚柔归希 order', () => {
    const titles = buildSuite().map((m) => m.title);
    assert.deepEqual(titles, ['玄', '水', '朴', '虚', '柔', '归', '希']);
  });
});
