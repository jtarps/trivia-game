import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface SeedQuestion {
  text: string;
  difficulty: "easy" | "medium" | "hard";
  answers: { text: string; isCorrect: boolean }[];
}

interface SeedCategory {
  name: string;
  slug: string;
  emoji: string;
  questions: SeedQuestion[];
}

const categories: SeedCategory[] = [
  {
    name: "General Knowledge",
    slug: "general",
    emoji: "🧠",
    questions: [
      {
        text: "What is the largest ocean on Earth?",
        difficulty: "easy",
        answers: [
          { text: "Pacific Ocean", isCorrect: true },
          { text: "Atlantic Ocean", isCorrect: false },
          { text: "Indian Ocean", isCorrect: false },
          { text: "Arctic Ocean", isCorrect: false },
        ],
      },
      {
        text: "How many continents are there?",
        difficulty: "easy",
        answers: [
          { text: "7", isCorrect: true },
          { text: "5", isCorrect: false },
          { text: "6", isCorrect: false },
          { text: "8", isCorrect: false },
        ],
      },
      {
        text: "What is the hardest natural substance on Earth?",
        difficulty: "easy",
        answers: [
          { text: "Diamond", isCorrect: true },
          { text: "Gold", isCorrect: false },
          { text: "Iron", isCorrect: false },
          { text: "Platinum", isCorrect: false },
        ],
      },
      {
        text: "Which country has the most time zones?",
        difficulty: "medium",
        answers: [
          { text: "France", isCorrect: true },
          { text: "Russia", isCorrect: false },
          { text: "United States", isCorrect: false },
          { text: "China", isCorrect: false },
        ],
      },
      {
        text: "What is the smallest country in the world by area?",
        difficulty: "medium",
        answers: [
          { text: "Vatican City", isCorrect: true },
          { text: "Monaco", isCorrect: false },
          { text: "San Marino", isCorrect: false },
          { text: "Liechtenstein", isCorrect: false },
        ],
      },
      {
        text: "What is the longest river in the world?",
        difficulty: "medium",
        answers: [
          { text: "Nile", isCorrect: true },
          { text: "Amazon", isCorrect: false },
          { text: "Mississippi", isCorrect: false },
          { text: "Yangtze", isCorrect: false },
        ],
      },
      {
        text: "What is the capital of Mongolia?",
        difficulty: "hard",
        answers: [
          { text: "Ulaanbaatar", isCorrect: true },
          { text: "Darkhan", isCorrect: false },
          { text: "Erdenet", isCorrect: false },
          { text: "Choibalsan", isCorrect: false },
        ],
      },
      {
        text: "Which language has the most native speakers worldwide?",
        difficulty: "hard",
        answers: [
          { text: "Mandarin Chinese", isCorrect: true },
          { text: "English", isCorrect: false },
          { text: "Spanish", isCorrect: false },
          { text: "Hindi", isCorrect: false },
        ],
      },
      {
        text: "What is the only letter not appearing in any U.S. state name?",
        difficulty: "hard",
        answers: [
          { text: "Q", isCorrect: true },
          { text: "X", isCorrect: false },
          { text: "Z", isCorrect: false },
          { text: "J", isCorrect: false },
        ],
      },
      {
        text: "How many keys are on a standard piano?",
        difficulty: "medium",
        answers: [
          { text: "88", isCorrect: true },
          { text: "76", isCorrect: false },
          { text: "92", isCorrect: false },
          { text: "84", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "Science",
    slug: "science",
    emoji: "🔬",
    questions: [
      {
        text: "What planet is known as the Red Planet?",
        difficulty: "easy",
        answers: [
          { text: "Mars", isCorrect: true },
          { text: "Venus", isCorrect: false },
          { text: "Jupiter", isCorrect: false },
          { text: "Saturn", isCorrect: false },
        ],
      },
      {
        text: "What is the chemical symbol for water?",
        difficulty: "easy",
        answers: [
          { text: "H₂O", isCorrect: true },
          { text: "CO₂", isCorrect: false },
          { text: "NaCl", isCorrect: false },
          { text: "O₂", isCorrect: false },
        ],
      },
      {
        text: "How many bones are in the adult human body?",
        difficulty: "easy",
        answers: [
          { text: "206", isCorrect: true },
          { text: "186", isCorrect: false },
          { text: "256", isCorrect: false },
          { text: "302", isCorrect: false },
        ],
      },
      {
        text: "What is the powerhouse of the cell?",
        difficulty: "easy",
        answers: [
          { text: "Mitochondria", isCorrect: true },
          { text: "Nucleus", isCorrect: false },
          { text: "Ribosome", isCorrect: false },
          { text: "Golgi apparatus", isCorrect: false },
        ],
      },
      {
        text: "What gas do plants absorb from the atmosphere?",
        difficulty: "medium",
        answers: [
          { text: "Carbon dioxide", isCorrect: true },
          { text: "Oxygen", isCorrect: false },
          { text: "Nitrogen", isCorrect: false },
          { text: "Hydrogen", isCorrect: false },
        ],
      },
      {
        text: "What is the speed of light approximately in km/s?",
        difficulty: "medium",
        answers: [
          { text: "300,000 km/s", isCorrect: true },
          { text: "150,000 km/s", isCorrect: false },
          { text: "500,000 km/s", isCorrect: false },
          { text: "1,000,000 km/s", isCorrect: false },
        ],
      },
      {
        text: "What is the most abundant element in the universe?",
        difficulty: "medium",
        answers: [
          { text: "Hydrogen", isCorrect: true },
          { text: "Helium", isCorrect: false },
          { text: "Oxygen", isCorrect: false },
          { text: "Carbon", isCorrect: false },
        ],
      },
      {
        text: "What is the half-life of Carbon-14 approximately?",
        difficulty: "hard",
        answers: [
          { text: "5,730 years", isCorrect: true },
          { text: "1,200 years", isCorrect: false },
          { text: "10,000 years", isCorrect: false },
          { text: "50,000 years", isCorrect: false },
        ],
      },
      {
        text: "Which subatomic particle has no electric charge?",
        difficulty: "hard",
        answers: [
          { text: "Neutron", isCorrect: true },
          { text: "Proton", isCorrect: false },
          { text: "Electron", isCorrect: false },
          { text: "Positron", isCorrect: false },
        ],
      },
      {
        text: "What phenomenon causes a star to collapse into a black hole?",
        difficulty: "hard",
        answers: [
          { text: "Gravitational collapse", isCorrect: true },
          { text: "Nuclear fission", isCorrect: false },
          { text: "Electromagnetic radiation", isCorrect: false },
          { text: "Thermal expansion", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "History",
    slug: "history",
    emoji: "📜",
    questions: [
      {
        text: "In what year did World War II end?",
        difficulty: "easy",
        answers: [
          { text: "1945", isCorrect: true },
          { text: "1944", isCorrect: false },
          { text: "1946", isCorrect: false },
          { text: "1943", isCorrect: false },
        ],
      },
      {
        text: "Who was the first President of the United States?",
        difficulty: "easy",
        answers: [
          { text: "George Washington", isCorrect: true },
          { text: "Thomas Jefferson", isCorrect: false },
          { text: "John Adams", isCorrect: false },
          { text: "Benjamin Franklin", isCorrect: false },
        ],
      },
      {
        text: "What ancient civilization built the pyramids of Giza?",
        difficulty: "easy",
        answers: [
          { text: "Egyptians", isCorrect: true },
          { text: "Romans", isCorrect: false },
          { text: "Greeks", isCorrect: false },
          { text: "Mesopotamians", isCorrect: false },
        ],
      },
      {
        text: "In what year did the Berlin Wall fall?",
        difficulty: "medium",
        answers: [
          { text: "1989", isCorrect: true },
          { text: "1991", isCorrect: false },
          { text: "1987", isCorrect: false },
          { text: "1990", isCorrect: false },
        ],
      },
      {
        text: "Who wrote the Communist Manifesto?",
        difficulty: "medium",
        answers: [
          { text: "Karl Marx and Friedrich Engels", isCorrect: true },
          { text: "Vladimir Lenin", isCorrect: false },
          { text: "Joseph Stalin", isCorrect: false },
          { text: "Leon Trotsky", isCorrect: false },
        ],
      },
      {
        text: "What was the name of the ship on which the Pilgrims traveled to America?",
        difficulty: "medium",
        answers: [
          { text: "Mayflower", isCorrect: true },
          { text: "Santa Maria", isCorrect: false },
          { text: "Endeavour", isCorrect: false },
          { text: "Beagle", isCorrect: false },
        ],
      },
      {
        text: "Which empire was ruled by Genghis Khan?",
        difficulty: "medium",
        answers: [
          { text: "Mongol Empire", isCorrect: true },
          { text: "Ottoman Empire", isCorrect: false },
          { text: "Roman Empire", isCorrect: false },
          { text: "Persian Empire", isCorrect: false },
        ],
      },
      {
        text: "In what year was the Magna Carta signed?",
        difficulty: "hard",
        answers: [
          { text: "1215", isCorrect: true },
          { text: "1066", isCorrect: false },
          { text: "1492", isCorrect: false },
          { text: "1302", isCorrect: false },
        ],
      },
      {
        text: "What was the last dynasty to rule China?",
        difficulty: "hard",
        answers: [
          { text: "Qing Dynasty", isCorrect: true },
          { text: "Ming Dynasty", isCorrect: false },
          { text: "Tang Dynasty", isCorrect: false },
          { text: "Han Dynasty", isCorrect: false },
        ],
      },
      {
        text: "Who was the first woman to win a Nobel Prize?",
        difficulty: "hard",
        answers: [
          { text: "Marie Curie", isCorrect: true },
          { text: "Rosalind Franklin", isCorrect: false },
          { text: "Dorothy Hodgkin", isCorrect: false },
          { text: "Ada Lovelace", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "Entertainment",
    slug: "entertainment",
    emoji: "🎬",
    questions: [
      {
        text: "What movie features the quote 'I'll be back'?",
        difficulty: "easy",
        answers: [
          { text: "The Terminator", isCorrect: true },
          { text: "Predator", isCorrect: false },
          { text: "Total Recall", isCorrect: false },
          { text: "Commando", isCorrect: false },
        ],
      },
      {
        text: "Who played Jack in the movie Titanic?",
        difficulty: "easy",
        answers: [
          { text: "Leonardo DiCaprio", isCorrect: true },
          { text: "Brad Pitt", isCorrect: false },
          { text: "Matt Damon", isCorrect: false },
          { text: "Johnny Depp", isCorrect: false },
        ],
      },
      {
        text: "What is the highest-grossing film of all time (not adjusted for inflation)?",
        difficulty: "easy",
        answers: [
          { text: "Avatar", isCorrect: true },
          { text: "Avengers: Endgame", isCorrect: false },
          { text: "Titanic", isCorrect: false },
          { text: "Star Wars: The Force Awakens", isCorrect: false },
        ],
      },
      {
        text: "Which band released the album 'Abbey Road'?",
        difficulty: "medium",
        answers: [
          { text: "The Beatles", isCorrect: true },
          { text: "The Rolling Stones", isCorrect: false },
          { text: "Led Zeppelin", isCorrect: false },
          { text: "Pink Floyd", isCorrect: false },
        ],
      },
      {
        text: "What TV show is set in the fictional continent of Westeros?",
        difficulty: "medium",
        answers: [
          { text: "Game of Thrones", isCorrect: true },
          { text: "The Witcher", isCorrect: false },
          { text: "Lord of the Rings", isCorrect: false },
          { text: "Vikings", isCorrect: false },
        ],
      },
      {
        text: "Who directed the movie 'Pulp Fiction'?",
        difficulty: "medium",
        answers: [
          { text: "Quentin Tarantino", isCorrect: true },
          { text: "Martin Scorsese", isCorrect: false },
          { text: "Steven Spielberg", isCorrect: false },
          { text: "Christopher Nolan", isCorrect: false },
        ],
      },
      {
        text: "What year was the first episode of The Simpsons aired?",
        difficulty: "hard",
        answers: [
          { text: "1989", isCorrect: true },
          { text: "1987", isCorrect: false },
          { text: "1991", isCorrect: false },
          { text: "1993", isCorrect: false },
        ],
      },
      {
        text: "Which artist painted the ceiling of the Sistine Chapel?",
        difficulty: "medium",
        answers: [
          { text: "Michelangelo", isCorrect: true },
          { text: "Leonardo da Vinci", isCorrect: false },
          { text: "Raphael", isCorrect: false },
          { text: "Donatello", isCorrect: false },
        ],
      },
      {
        text: "What is the name of the fictional language spoken by the Elves in Lord of the Rings?",
        difficulty: "hard",
        answers: [
          { text: "Sindarin", isCorrect: true },
          { text: "Klingon", isCorrect: false },
          { text: "Dothraki", isCorrect: false },
          { text: "Valyrian", isCorrect: false },
        ],
      },
      {
        text: "Which video game franchise features a character named Master Chief?",
        difficulty: "easy",
        answers: [
          { text: "Halo", isCorrect: true },
          { text: "Call of Duty", isCorrect: false },
          { text: "Gears of War", isCorrect: false },
          { text: "Destiny", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "Sports",
    slug: "sports",
    emoji: "⚽",
    questions: [
      {
        text: "How many players are on a standard soccer team on the field?",
        difficulty: "easy",
        answers: [
          { text: "11", isCorrect: true },
          { text: "9", isCorrect: false },
          { text: "10", isCorrect: false },
          { text: "12", isCorrect: false },
        ],
      },
      {
        text: "In which sport would you perform a slam dunk?",
        difficulty: "easy",
        answers: [
          { text: "Basketball", isCorrect: true },
          { text: "Volleyball", isCorrect: false },
          { text: "Tennis", isCorrect: false },
          { text: "Football", isCorrect: false },
        ],
      },
      {
        text: "What country hosted the 2016 Summer Olympics?",
        difficulty: "easy",
        answers: [
          { text: "Brazil", isCorrect: true },
          { text: "United Kingdom", isCorrect: false },
          { text: "Japan", isCorrect: false },
          { text: "China", isCorrect: false },
        ],
      },
      {
        text: "Who holds the record for the most home runs in a single MLB season?",
        difficulty: "medium",
        answers: [
          { text: "Barry Bonds", isCorrect: true },
          { text: "Mark McGwire", isCorrect: false },
          { text: "Sammy Sosa", isCorrect: false },
          { text: "Babe Ruth", isCorrect: false },
        ],
      },
      {
        text: "What is the term for scoring three goals in a single hockey game?",
        difficulty: "medium",
        answers: [
          { text: "Hat trick", isCorrect: true },
          { text: "Triple play", isCorrect: false },
          { text: "Three-peat", isCorrect: false },
          { text: "Trifecta", isCorrect: false },
        ],
      },
      {
        text: "Which tennis tournament is played on a clay surface?",
        difficulty: "medium",
        answers: [
          { text: "French Open", isCorrect: true },
          { text: "Wimbledon", isCorrect: false },
          { text: "US Open", isCorrect: false },
          { text: "Australian Open", isCorrect: false },
        ],
      },
      {
        text: "In which year were women first allowed to compete in the modern Olympics?",
        difficulty: "hard",
        answers: [
          { text: "1900", isCorrect: true },
          { text: "1896", isCorrect: false },
          { text: "1920", isCorrect: false },
          { text: "1912", isCorrect: false },
        ],
      },
      {
        text: "Which country has won the most FIFA World Cup titles?",
        difficulty: "medium",
        answers: [
          { text: "Brazil", isCorrect: true },
          { text: "Germany", isCorrect: false },
          { text: "Italy", isCorrect: false },
          { text: "Argentina", isCorrect: false },
        ],
      },
      {
        text: "What is the diameter of a basketball hoop in inches?",
        difficulty: "hard",
        answers: [
          { text: "18 inches", isCorrect: true },
          { text: "16 inches", isCorrect: false },
          { text: "20 inches", isCorrect: false },
          { text: "22 inches", isCorrect: false },
        ],
      },
      {
        text: "Which swimmer has the most Olympic gold medals?",
        difficulty: "hard",
        answers: [
          { text: "Michael Phelps", isCorrect: true },
          { text: "Mark Spitz", isCorrect: false },
          { text: "Ian Thorpe", isCorrect: false },
          { text: "Ryan Lochte", isCorrect: false },
        ],
      },
    ],
  },
];

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.answer.deleteMany();
  await prisma.question.deleteMany();
  await prisma.category.deleteMany();

  for (const cat of categories) {
    const category = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        emoji: cat.emoji,
      },
    });

    for (const q of cat.questions) {
      await prisma.question.create({
        data: {
          text: q.text,
          difficulty: q.difficulty,
          categoryId: category.id,
          answers: {
            create: q.answers,
          },
        },
      });
    }
  }

  const qCount = await prisma.question.count();
  console.log(`Seeded ${categories.length} categories with ${qCount} questions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
