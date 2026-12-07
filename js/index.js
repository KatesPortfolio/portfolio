// const designButton = document.getElementById("design-button");
// const aboutButton = document.getElementById("about-button");
// const animationButton = document.getElementById("animation-button");
// const myStoryButton = document.getElementById("myStory-button");
// const webDevelopmentButton = document.getElementById("webDevelopment-button");
// const gameDevelopmentButton = document.getElementById("gameDevelopment-button");

// const main = document.querySelector("main");

// function navigateToPage(page) {
//     switch (page) {
//         case "home":
//             homePage();
//             break;
//         case "about":
//             aboutMePage();
//             break;
//         case "animation":
//             animationPage();
//             break;
//         case "design":
//             designPage();
//             break;
//         case "webDevelopment":
//             webDevelopmentPage();
//             break;
//         case "gameDevelopment":
//             gameDevelopmentPage();
//             break;
//         default:
//             homePage();
//     }
// }

// designButton.addEventListener("click", () => navigateToPage("design"));
// aboutButton.addEventListener("click", () => navigateToPage("about"));
// animationButton.addEventListener("click", () => navigateToPage("animation"));
// myStoryButton.addEventListener("click", () => navigateToPage("about"));
// webDevelopmentButton.addEventListener("click", () => navigateToPage("webDevelopment"));
// gameDevelopmentButton.addEventListener("click", () => navigateToPage("gameDevelopment"));

// const portfolioContainer = document.getElementById("portfolio-container");
// const filterButton = document.getElementById("filter-button");
// const workTitle = document.getElementById("title-work");

// function renderPortfolio() {
//     portfolioContainer.innerHTML = ""; 

//     const designProjects = projects.filter(p => p.category === "design");

//     const grid = document.createElement("div");
//     grid.className = "project-grid";

// for (const project of designProjects) {
    
//     const card = document.createElement("div");
//     card.className = "project-card";

//     card.innerHTML = `
//         <div class="project-image-placeholder"></div>
//         <div class="project-info">
//             <h3 class="project-title">${project.title}</h3>
//             <p class="project-tools">${project.tools.join(", ")}</p>
//         </div>
//         <button id="filter-button">FILTER</button>
//     `;

//     grid.appendChild(card);
// }

//     portfolioContainer.appendChild(grid); 
// }

// filterButton.addEventListener("click", renderPortfolio)

// function homePage(){
//     main.innerHTML = "";

//     main.innerHTML = `
//       <div class="section-1">
//             <div class="img-container">
//                 <h1 id="startside-h1">ANIMATION, DESIGN & TECH</h1>
//                 <h2 id="startside-h2">from my studio</h2>
//             </div>
//         </div>

//         <div class="section-2">
//             <div id="img-container-2"></div>
//             <div id="aboutMe">
//                 <h1 id="welcome-title">welcome</h1>
//                 <h1 id="hey-title">HEY I´M KATARINA</h1>
//                 <p id="aboutme-information">I am a soul of many crafts, a multi-doer who finds magic in every project. My heart belongs to the mountains; their peaks are where my creativity takes flight, and their stillness is what allows me to stay creative.</p>
//                 <div id="button-div">
//                     <button id="myStory-button">MY STORY</button>
//                 </div>
//             </div>
//             <div id="img-container-3"></div>
//         </div>

//         <div class="section-3">
//             <!-- <img src=""></img> -->
//             <h2 class="textLength">ANIMATION/ DESIGN/ DEVELOPMENT/ TECH</h2>
//         </div>`;
// }

// homePage();


// function aboutMePage() {
//     main.innerHTML = "";

//     main.innerHTML = ` <div class="aboutMe-section-1">
//             <div class="aboutMe-leftSide">
//                 <h1 id="page-title">ABOUT ME</h1>

//                 <div class="aboutme-wrapper">
//                     <h3 id="aboutMe-title">Hi, I´m Katarina</h3>
//                     <p class="aboutMe-p">This site is a collection of my journey so far. With a degree in Media Technical Software Development and Design makes my passion for turning creative designs into functional code. I love the process of building things from scratch and have a keen eye for detail (yes, I’m the one who needs every pixel to be in its right place!)

// When I’m not developing, I pour my creativity into my art. I even run a small side business where I sell my work—it’s my favorite way to spend my weekends and a big part of who I am. 

// <br> <br> <strong>Take a look around to get to know both the developer and the artist!</strong></p>
//                 </div>
//             </div>
//             <div class="aboutMe-rightSide">
//                 <img id="aboutMe-picture" src="">

//                 <div class="university-information">
//                     <p class="university-title">Media Technology: Web Based Design and Development, Bachelor’s programme</p>
//                     <p class="university-knowledge">HTML, CSS, JAVASCRIPT, C#, ADOBE, FIGMA, AFFINITY, UNITY, BLENDER, RIDER</p>
//                     <p class="work-title">WORK</p>
//                     <p class="work-knowledge">Artvise, Custom service, word</p>
//                 </div>
//             </div>
//         </div>

//         <div class="aboutMe-section-2">

//             <div class="aboutme-img-container-1"></div>

//             <div class="studio-information">
//                 <h1 class="title-information">DESIGN</h1>
//                 <p class="paragraph-information">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent lobortis in nibh eget ornare. Aenean at dolor neque. Integer vel tortor semper, lacinia libero at, viverra metus. Donec mattis elementum magna, quis porta felis molestie at. Donec tristique urna efficitur sapien elementum, at volutpat est tincidunt. Vivamus vulputate nisi lobortis laoreet viverra. Aliquam suscipit massa leo, ac accumsan quam tempus nec. Aliquam sit amet sapien eleifend, ullamcorper lacus et, mattis nulla. Phasellus molestie, augue fringilla iaculis sagittis, tortor eros sodales dui, imperdiet sagittis eros ex vel purus. Nullam diam magna, scelerisque ac mollis vel, mollis vitae nibh.</p>
//             </div>
//         </div>

//         <div class="aboutMe-section-3">

//             <div class="studio-information">
//                 <h1 class="title-information">CODING</h1>
//                 <p class="paragraph-information">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent lobortis in nibh eget ornare. Aenean at dolor neque. Integer vel tortor semper, lacinia libero at, viverra metus. Donec mattis elementum magna, quis porta felis molestie at. Donec tristique urna efficitur sapien elementum, at volutpat est tincidunt. Vivamus vulputate nisi lobortis laoreet viverra. Aliquam suscipit massa leo, ac accumsan quam tempus nec. Aliquam sit amet sapien eleifend, ullamcorper lacus et, mattis nulla. Phasellus molestie, augue fringilla iaculis sagittis, tortor eros sodales dui, imperdiet sagittis eros ex vel purus. Nullam diam magna, scelerisque ac mollis vel, mollis vitae nibh.</p>
//             </div>

//             <div class="aboutme-img-container-3">
//             </div>
//         </div>`;
// }

// aboutMePage();

const main = document.querySelector("main");

// 1. Säkerhetskolla och koppla knappar i headern om de finns
const designButton = document.getElementById("design-button");
const aboutButton = document.getElementById("about-button");
const animationButton = document.getElementById("animation-button");
const webDevelopmentButton = document.getElementById("webDevelopment-button");
const gameDevelopmentButton = document.getElementById("gameDevelopment-button");

if (designButton) designButton.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("design"); });
if (aboutButton) aboutButton.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("about"); });
if (animationButton) animationButton.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("animation"); });
if (webDevelopmentButton) webDevelopmentButton.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("webDevelopment"); });
if (gameDevelopmentButton) gameDevelopmentButton.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("gameDevelopment"); });

// 2. Navigeringsfunktion
function navigateToPage(page) {
    switch (page) {
        case "home":
            homePage();
            break;
        case "about":
            aboutMePage();
            break;
        case "animation":
            animationPage();
            break;
        case "design":
            designPage();
            break;
        case "webDevelopment":
            webDevelopmentPage();
            break;
        case "gameDevelopment":
            gameDevelopmentPage();
            break;
        default:
            homePage();
    }
}

// 3. Startsidan
function homePage(){
    if (!main) return;

    main.innerHTML = `
      <div class="section-1">
            <div class="img-container">
                <h1 id="startside-h1">ANIMATION, DESIGN & TECH</h1>
                <h2 id="startside-h2">from my studio</h2>
            </div>
        </div>

        <div class="section-2">
            <div id="img-container-2"></div>
            <div id="aboutMe">
                <h1 id="welcome-title">welcome</h1>
                <h1 id="hey-title">HEY I´M KATARINA</h1>
                <p id="aboutme-information">I am a soul of many crafts, a multi-doer who finds magic in every project. My heart belongs to the mountains; their peaks are where my creativity takes flight, and their stillness is what allows me to stay creative.</p>
                <div id="button-div">
                    <button id="myStory-button">MY STORY</button>
                </div>
            </div>
            <div id="img-container-3"></div>
        </div>

        <div class="section-3">
            <h2 class="textLength">ANIMATION/ DESIGN/ DEVELOPMENT/ TECH</h2>
        </div>`;

    // Koppla "MY STORY"-knappen efter att den har skapats i HTML:en
    const myStoryButton = document.getElementById("myStory-button");
    if (myStoryButton) {
        myStoryButton.addEventListener("click", () => navigateToPage("about"));
    }
}

// 4. About Me-sidan
function aboutMePage() {
    if (!main) return;

    main.innerHTML = ` 
        <div class="aboutMe-section-1">
            <div class="aboutMe-leftSide">
                <h1 id="page-title">ABOUT ME</h1>
                <div class="aboutme-wrapper">
                    <h3 id="aboutMe-title">Hi, I´m Katarina</h3>
                    <p class="aboutMe-p">This site is a collection of my journey so far...</p>
                </div>
            </div>
            <div class="aboutMe-rightSide">
                <img id="aboutMe-picture" src="">
                <div class="university-information">
                    <p class="university-title">Media Technology: Web Based Design and Development</p>
                </div>
            </div>
        </div>`;
}


function animationPage() {
    if (!main) return;
    main.innerHTML = `<h1 style="padding: 20px; text-align: text-align: left; color: #6a6352de; font-family: 'CrimsonTextRegular'; font-size: 38px;">ANIMATION</h1>`;
    createDivs("animation");
}

function designPage() {
    if (!main) return;
    main.innerHTML = `<h1 style="padding: 20px; text-align: left; color: #6a6352de; font-family: 'CrimsonTextRegular'; font-size: 38px; ">DESIGN</h1>`;
    
    createDivs("design");
}

function webDevelopmentPage() {
    if (!main) return;
    main.innerHTML = `<h1 style="padding: 20px; text-align: left; color: #6a6352de; font-family: 'CrimsonTextRegular'; font-size: 38px;">WEB DEVELOPMENT</h1>`;
    createDivs("webdevelopment");
}

function gameDevelopmentPage() {
    if (!main) return;
    main.innerHTML = `<h1 style="padding: 20px; text-align: left; color: #6a6352de; font-family: 'CrimsonTextRegular'; font-size: 38px;">GAME DEVELOPMENT</h1>`;
    createDivs("gamedevelopment");
}

homePage();

function createDivs(category){
    const grid = document.createElement("div");
    grid.className = "project-grid";

    for(let db of projects){
        if(db.category == category){
            const div = document.createElement("div");
            div.classList.add("project-card");
            div.innerHTML = `
                <div class="project-image-placeholder"></div>
                 <div class="project-info">
                 <div class="project-text">
                <h3 class="project-title">${db.title}</h3>
                <p class="project-tools">${db.tools.join(", ")}</p>
                </div>
                <button class="see-more-btn">
                    <img src="../assets/icon/arrow_forward.svg" class="arrow-icon" alt="Pil höger">
                </button>
            </div>`;
            grid.appendChild(div);
        }
    }
    main.appendChild(grid);
}

createDivs("design");