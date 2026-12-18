export function create_card_timeline(viewport_height: number, card_count: number) {
  const pin_start = viewport_height * 0.2
  const intro_start = viewport_height * 0.6
  const card_distance = viewport_height * 1.25
  return {
    pin_start,
    intro_start,
    card_distance,
    card_count,
    track_height: viewport_height + intro_start + card_count * card_distance,
  }
}

export function get_card_index(timeline: ReturnType<typeof create_card_timeline>, distance: number) {
  if (distance < timeline.intro_start) return -1
  return Math.min(timeline.card_count - 1, Math.floor((distance - timeline.intro_start) / timeline.card_distance))
}
