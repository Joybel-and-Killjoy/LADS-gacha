const button = document.getElementById('main-button');
const output = document.getElementById('photo-output');
const nameOfMan = document.getElementById('name');

const ladsMen = {
    Berkley: ["Berk1.jpg", "Berk2.jpg", "Berk3.jpg", "Berk4.jpg", "Berk5.jpg", "Berk6.jpg", "Berk7.jpg", "Berk8.jpg", "Berk9.jpg", "Berk10.jpg", "Berk11.jpg", "Berk12.jpg", "Berk13.jpg", "Berk14.jpg", "Berk15.jpg", "Berk16.jpg", "Berk17.jpg", "Berk18.jpg", "Berk19.jpg", "Berk20.jpg"],
    Sylus: ["Sylus1.jpg", "Sylus2.jpg", "Sylus3.jpg", "Sylus4.jpg", "Sylus5.jpg", "Sylus6.jpg", "Sylus7.jpg", "Sylus8.jpg", "Sylus9.jpg", "Sylus10.jpg", "Sylus11.jpg", "Sylus12.jpg", "Sylus13.jpg"],
    Rafayel: ["Raf1.jpg", "Raf2.jpg", "Raf3.jpg", "Raf4.jpg", "Raf5.jpg", "Raf6.jpg", "Raf7.jpg", "Raf8.jpg", "Raf9.jpg", "Raf10.jpg", "Raf11.jpg"],
    Xavier: ["Xav1.jpg", "Xav2.jpg", "Xav3.jpg", "Xav4.jpg", "Xav5.jpg", "Xav6.jpg", "Xav7.jpg", "Xav8.jpg", "Xav9.jpg", "Xav10.jpg"],
    Zayne: ["Zayne1.jpg", "Zayne2.jpg", "Zayne3.jpg", "Zayne4.jpg", "Zayne5.jpg", "Zayne6.jpg", "Zayne7.jpg", "Zayne8.jpg", "Zayne9.jpg", "Zayne10.jpg", "Zayne11.jpg"]
};

button.addEventListener('click', () => {
    const menArray = Object.keys(ladsMen); //Object.keys grabs the head of the object (ladsMen) (Berkley, Sylus, Rafayel, etc.).
    const randMen = menArray[Math.floor(Math.random() * menArray.length)];//Any random ladsMen. Now a string like "Berkley".
    nameOfMan.textContent = `You got: ${randMen}!`;
    const photos = ladsMen[randMen]; //Grabs array of chosen man's photos. Ex. [randMen] = "Berkley".
    const randomPhoto = photos[Math.floor(Math.random() * photos.length)];
    output.src = randomPhoto;   // sets the photo file
    output.alt = randMen;       // accessibility text

})