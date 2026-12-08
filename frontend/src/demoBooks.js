export const demoBooks = [
  ["the-midnight-library", "The Midnight Library", "Matt Haig", 2020, "Fiction", "midnight", "Between life and death stands a library. Each volume offers Nora Seed a chance to see what might have happened if she had made a different choice."],
  ["the-alchemist", "The Alchemist", "Paulo Coelho", 1988, "Fiction", "alchemist", "A young shepherd named Santiago follows a recurring dream across the desert in search of treasure."],
  ["dune", "Dune", "Frank Herbert", 1965, "Science Fiction", "dune", "On the desert planet Arrakis, Paul Atreides is drawn into a struggle for control of the most valuable substance in the universe."],
  ["the-creative-act", "The Creative Act", "Rick Rubin", 2023, "Nonfiction", "creative", "A reflection on the habits and ways of paying attention that help creative work take shape."],
  ["piranesi", "Piranesi", "Susanna Clarke", 2020, "Fantasy", "piranesi", "Piranesi maps a house of endless halls and ocean tides until a message makes him question everything he knows about his world."],
  ["frankenstein", "Frankenstein", "Mary Shelley", 1818, "Classics", "frankenstein", "A scientist brings a creature to life and must reckon with the consequences of abandoning his creation."],
  ["to-the-lighthouse", "To the Lighthouse", "Virginia Woolf", 1927, "Classics", "lighthouse", "A family’s visits to the Isle of Skye unfold across years of change, loss, and shifting perspectives."],
  ["braiding-sweetgrass", "Braiding Sweetgrass", "Robin Wall Kimmerer", 2013, "Nonfiction", "sweetgrass", "A botanist and member of the Citizen Potawatomi Nation brings Indigenous knowledge and scientific observation together in essays about the natural world."],
].map(([_id, title, author, publishYear, genre, cover, description]) => ({
  _id, title, author, publishYear, genre, cover, description,
}));