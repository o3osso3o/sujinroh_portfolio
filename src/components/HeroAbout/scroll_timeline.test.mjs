import assert from 'node:assert/strict'
import test from 'node:test'
import { create_card_timeline, get_card_index } from './scroll_timeline.ts'

for (const [name, height, count] of [['desktop', 1080, 2], ['laptop', 720, 2], ['mobile', 844, 5]]) {
  test(`${name}: each About card holds, reverses and releases with Hero`, () => {
    const timeline = create_card_timeline(height, count)
    assert.ok(timeline.pin_start < timeline.intro_start)
    assert.equal(get_card_index(timeline, timeline.pin_start), -1)
    assert.equal(get_card_index(timeline, -100), -1)
    assert.equal(get_card_index(timeline, timeline.intro_start - 1), -1)
    for (let index = 0; index < count; index++) {
      const start = timeline.intro_start + index * timeline.card_distance
      assert.equal(get_card_index(timeline, start), index)
      assert.equal(get_card_index(timeline, start + timeline.card_distance - 1), index)
      if (index > 0) assert.equal(get_card_index(timeline, start - 1), index - 1)
    }
    const release = timeline.track_height - height
    assert.equal(release, timeline.intro_start + count * timeline.card_distance)
    assert.equal(get_card_index(timeline, release + height), count - 1)
  })
}
