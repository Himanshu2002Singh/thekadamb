// Stock photography from Unsplash. Replace with The Kadamb's own photos when they are available.
export const photoUrl = (id: string, width = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
