export type Game = {
    id: string;
    slug: string;
    title: string;
    category: string;
    description: string;
    image: string;
    rating: number;
    developer: string;
    publisher: string;
    releaseDate: string;
    platforms: string[];
    gameplayMechanics: string[];
    story: string;
    settings: string;
    combatSysle: string;
    worldDesign: string;
    playerChoiceImpace: boolean;
    multiplyer: boolean;
    expensionContent: string[];
    difficulty: string;
    progressionSystem: string;
};

export const games: Game[] = [
    {
        id: "1",
        slug: "elden-ring",
        title: "Elden Ring",
        category: "Action RPG",
        description:
            "An open-world fantasy RPG featuring challenging combat, deep exploration, and a rich narrative.",
          image: "https://picsum.photos/seed/eldenring/600/400",
        rating: 9.8,
        developer: "FromSoftware",
        publisher: "Bandai Namco Entertainment",
        releaseDate: "2022-02-25",
        platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X/S"],
        gameplayMechanics: [
            "Open World Exploration",
            "Souls-like Combat",
            "Character Customization",
            "Boss Battles"
        ],
        story:
            "The Tarnished must gather the fragments of the Elden Ring and become the Elden Lord.",
        settings: "The Lands Between",
        combatSysle: "Real-time melee, magic, and ranged combat",
        worldDesign: "Massive interconnected open world",
        playerChoiceImpace: true,
        multiplyer: true,
        expensionContent: ["Shadow of the Erdtree"],
        difficulty: "Hard",
        progressionSystem: "Leveling, equipment upgrades, skill builds"
    },
    {
        id: "2",
        slug: "cyberpunk-2077",
        title: "Cyberpunk 2077",
        category: "Action RPG",
        description:
            "A futuristic RPG set in Night City where players shape their story through choices.",
         image: "https://picsum.photos/seed/cyberpunk2077/600/400",
        rating: 8.9,
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        releaseDate: "2020-12-10",
        platforms: ["PC", "PS5", "Xbox Series X/S"],
        gameplayMechanics: [
            "First-Person Combat",
            "Hacking",
            "Dialogue Choices",
            "Open World Exploration"
        ],
        story:
            "Play as V, a mercenary seeking immortality in a dystopian future.",
        settings: "Night City",
        combatSysle: "Gunplay, melee combat, and cybernetic abilities",
        worldDesign: "Dense urban open world",
        playerChoiceImpace: true,
        multiplyer: false,
        expensionContent: ["Phantom Liberty"],
        difficulty: "Medium",
        progressionSystem: "Skills, perks, cyberware upgrades"
    },
    {
        id: "3",
        slug: "the-witcher-3",
        title: "The Witcher 3: Wild Hunt",
        category: "RPG",
        description:
            "A story-driven fantasy RPG with meaningful choices and monster hunting.",
          image: "https://picsum.photos/seed/witcher3/600/400",
        rating: 9.7,
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        releaseDate: "2015-05-19",
        platforms: ["PC", "PS4", "PS5", "Xbox One", "Nintendo Switch"],
        gameplayMechanics: [
            "Quest Choices",
            "Monster Hunting",
            "Crafting",
            "Exploration"
        ],
        story:
            "Geralt searches for Ciri while confronting the Wild Hunt.",
        settings: "Northern Kingdoms",
        combatSysle: "Swordplay, signs, and alchemy",
        worldDesign: "Large open world with multiple regions",
        playerChoiceImpace: true,
        multiplyer: false,
        expensionContent: ["Hearts of Stone", "Blood and Wine"],
        difficulty: "Medium",
        progressionSystem: "Skills, gear upgrades, mutations"
    },
    {
        id: "4",
        slug: "minecraft",
        title: "Minecraft",
        category: "Sandbox",
        description:
            "A creative sandbox game where players can build, explore, and survive.",
          image: "https://picsum.photos/seed/minecraft/600/400",
        rating: 9.5,
        developer: "Mojang Studios",
        publisher: "Xbox Game Studios",
        releaseDate: "2011-11-18",
        platforms: ["PC", "PS4", "PS5", "Xbox", "Switch", "Mobile"],
        gameplayMechanics: [
            "Building",
            "Crafting",
            "Exploration",
            "Survival"
        ],
        story:
            "Create your own adventure in a procedurally generated world.",
        settings: "Block-based procedural world",
        combatSysle: "Simple melee and ranged combat",
        worldDesign: "Infinite procedural world",
        playerChoiceImpace: true,
        multiplyer: true,
        expensionContent: ["Caves & Cliffs", "The Wild Update"],
        difficulty: "Easy to Hard",
        progressionSystem: "Resource gathering and equipment crafting"
    },
    {
        id: "5",
        slug: "grand-theft-auto-v",
        title: "Grand Theft Auto V",
        category: "Action Adventure",
        description:
            "An open-world crime adventure featuring three playable protagonists.",
           image: "https://picsum.photos/seed/gtav/600/400",
        rating: 9.6,
        developer: "Rockstar North",
        publisher: "Rockstar Games",
        releaseDate: "2013-09-17",
        platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X/S"],
        gameplayMechanics: [
            "Open World",
            "Driving",
            "Shooting",
            "Heists"
        ],
        story:
            "Follow Michael, Franklin, and Trevor through a series of criminal escapades.",
        settings: "Los Santos",
        combatSysle: "Third-person shooting and melee combat",
        worldDesign: "Large urban open world",
        playerChoiceImpace: false,
        multiplyer: true,
        expensionContent: ["GTA Online Updates"],
        difficulty: "Medium",
        progressionSystem: "Money, properties, and equipment upgrades"
    }
];


export const categories = [
    {slug: "action-rpg", name: "Action RPG"},
    {slug: 'action-adventure', name:"Action Adventure"}
]