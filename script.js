
function nextMsg(){
    const msgs=[
        "Un kitta pesama irukka mudiyadhu… pesinaalum pothadhu 💖",
        "எவ்வளவு சண்டை வந்தாலும் உன்னை விட்டுவிட மாட்டேன் ❤️",
        "Nee irundha podhum… world ahh full ahh win pannina feeling varudhu 🌸",
        "என் எதிர்காலம் உன்னோட தான்... அது மட்டும் மாறாது 💕",
        "Un peru ketta odane en heart speed ahh adikum",
        "Nee illama naan irukkalam… aana santhosham ahh irukka mudiyadhu",
        "En future la yaar irundhalum parava illa… aana adhul nee kandippa irukkanum",
        "Un kai pidichu nadakkura oru life dhaan en aasa",
        "Un sirippu 😄 enakku dhaan… share panna koodadhu 😌💖"
    ];
    document.getElementById("text").innerText =
        msgs[Math.floor(Math.random()*msgs.length)];
}

function forgive(){
    alert("thanks 😭❤️ enime una hurt pannama erukaa try pannura dii.");
}
