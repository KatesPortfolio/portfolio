const projects = [
    // --- DESIGNPROJEKT ---
    {
        id: 1,
        category: "design",
        title: "Kallocain",
        tools: ["Affinity"], // Använder en array om du använt flera verktyg
        description: "Designed for a school project based on Karin Boye’s dystopian novel Kallocain, which follows a society that uses the drug Kallocain to control its citizens. While reading, I envisioned the system playing checkmate with people’s lives—a concept I developed further into the cover design.",
        process: "Hur processen såg ut...",
        how: "Metod och genomförande...",
        imageProfile: "../assets/design/Kallocain/kallocainOmslag.png",
        images: ["../assets/design/Kallocain/Kallocain1.png", "../assets/design/Kallocain/Kallocain2.png", "../assets/design/Kallocain/Kallocain3.png"] // Tom array just nu, perfekt för dina bilder sen!
    },
    {
        id: 2,
        category: "design",
        title: "Better you",
        tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Indesign"],
        description: "",
        process: "",
        how: "",
        images: [] 
    },
    {
        id: 3,
        category: "design",
        title: "Barrelracing",
        tools: ["Affinity"],
        description: "Barrelracing was my first graphic design project at Malmö University. While getting to know how Affinity worked, I chose to focus on barrel racing, drawing it freehand with inspiration from classic, old-school rodeos.",
        process: "",
        how: "",
        imageProfile: "../assets/design/Barrelracing/BarrelracingOmslag.png",
        images: ["../assets/design/Barrelracing/Barrelracing1.png"],
    },
    {
        id: 4,
        category: "design",
        title: "Country album",
        tools: ["Affinity"],
        description: "Created during a continuation course in graphic design, this project was all about designing an album cover that represents who we are. Naturally, I chose country music and horses. The cover was illustrated freehand in Affinity.",
        process: "",
        how: "",
        imageProfile: "../assets/design/CountryAlbum/Mockup.png",
        images: ["../assets/design/CountryAlbum/Countryalbum1.png"],
    },

    // --- UTVECKLINGSPROJEKT (DEVELOPMENT) ---
    {
        id: 5, // Fortsätt på ID-räkningen om de är i samma array
        category: "webdevelopment",
        title: "MAU Gossip",
        tools: ["JavaScript", "HTML", "CSS"], 
        description: "Developed as a group project, this interactive location-based game encourages players to physically explore Malmö. The story follows an elite group of real estate students hiding a dark secret that players must uncover. (Note: The game interface is in Swedish)",
        process: "",
        how: "",
        imageProfile: "../assets/design/MauGossip/mauGossipOmslag.png",
        images: [],
        link: "https://webshare.mau.se/aq2513/Crossmedia-projekt/html/homePage.html", 
    },
    {
        id: 6,
        category: "webdevelopment",
        title: "Highland Cows Tournament",
        tools: ["JavaScript", "Figma"],
        description: "Highland Cow Tournament is a fantasy website built as a school group project. The main goal was to explore and learn how to 3D visualize using code.",
        process: "",
        how: "",
        imageProfile: "../assets/design/HighlandCow/HighlandCowTournament.png",
        images: [],
        link: "https://katesportfolio.github.io/HighlandCow/",
    },
    // {
    //     id: 7,
    //     category: "webdevelopment",
    //     title: "Icecream Shop",
    //     tools: ["JavaScript"],
    //     description: "",
    //     process: "",
    //     how: "",
    //     images: []
    // },
    // {
    //     id: 8,
    //     category: "webdevelopment",
    //     title: "Snake",
    //     tools: ["JavaScript"],
    //     description: "",
    //     process: "",
    //     how: "",
    //     images: []
    // },
    // {
    //     id: 9,
    //     category: "webdevelopment",
    //     title: "Cozy Farm Game",
    //     tools: ["JavaScript"],
    //     description: "",
    //     process: "",
    //     how: "",
    //     images: []
    // },

    // {
    //     id: 11,
    //     category: "design",
    //     title: "Girl from the Prairie",
    //     tools: ["Figma"],
    //     description: "",
    //     process: "",
    //     how: "",
    //     images: []
    // },
    {
        id: 12,
        category: "gamedevelopment",
        title: "Roll a ball",
        tools: ["Unity", "Rider", "C#"],
        description: "",
        process: "",
        how: "",
        images: [],
        link: "",
    },
    {
        id: 13,
        category: "animation",
        title: "Rustys christmas in Chamonix",
        tools: ["Blender"],
        description: "A 3D modeling school project created in Blender. This animation tells the story of Rusty the dog spending his Christmas in Chamonix.",
        process: "",
        how: "",
        images: [],
        imageProfile: "../assets/animation/RustysChristmas/rustyslandscape.png",
        link: "",
    },

];
