function gimme (triplet) {
  let trip = triplet.slice()
  trip = trip.sort((a, b) => a - b)
  return triplet.indexOf(trip[1])
}