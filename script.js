
// const inputEl = document.getElementById("input");

// const infoTextEl = document.getElementById("info-text");

// const meaningContainerEl = document.getElementById("meaning-container");

// const titleEl = document.getElementById("title");

// const meaningEl = document.getElementById("meaning");   

// const audioEl = document.getElementById("audio");

// async function fetchApi(word) {
//     try {
//         infoTextEl.style.display = "block";

//         meaningContainerEl.style.display = "none"; 

//         infoTextEl.innerText = `Searching the meaning of "${word}"` 

//         const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        
//         const result = await fetch(url).then((res) => res.json());

//         if(result.title){
            
//             titleEl.innerText = word;
            
//             meaningEl.innerText = "N/A";
            
//             audioEl.style.display = "none";
            
//             infoTextEl.style.display = "none";
            
//             meaningContainerEl.style.display = "block"; 
        
//         } else {
//             infoTextEl.style.display = "none";
        
//             meaningContainerEl.style.display = "block";

//             audioEl.style.display = "inline-flex";

//             titleEl.innerText = result[0].word;
            
//             meaningEl.innerText = result[0].meanings[0].definitions[0].definition;
            
//             audioEl.src = result[0].phonetics[0].audio;

//         }
    
//     } catch (error) {

//         console.error(error);
//         infoTextEl.innerText = "Something went wrong. Try another word.";
// }
   

// }

// inputEl.addEventListener("keyup", (e)=>{ 
//     if (e.target.value && e.key === "Enter") {
//         fetchApi(e.target.value);
//     }

// });

const inputEl = document.getElementById("input");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("meaning");
const audioEl = document.getElementById("audio");

async function fetchApi(word) {
    try {
        // Show searching message and hide results
        infoTextEl.style.display = "block";
        meaningContainerEl.style.display = "none";
        infoTextEl.innerText = `Searching the meaning of "${word}"`;

        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        const result = await fetch(url).then((res) => res.json());

        if (result.title) {
            // Word not found
            titleEl.innerText = word;
            meaningEl.innerText = "N/A";
            audioEl.style.display = "none";
            infoTextEl.style.display = "none";
            meaningContainerEl.style.display = "block";
        } else if (Array.isArray(result) && result.length > 0) {
            // Word found - safely access properties
            const wordData = result[0];
            titleEl.innerText = wordData.word || word;

            // Check if meanings and definitions exist
            let definition = "No definition available.";
            if (wordData.meanings && wordData.meanings.length > 0 &&
                wordData.meanings[0].definitions && wordData.meanings[0].definitions.length > 0) {
                definition = wordData.meanings[0].definitions[0].definition;
            }
            meaningEl.innerText = definition;

            // Check if audio exists
            if (wordData.phonetics && wordData.phonetics.length > 0 && wordData.phonetics[0].audio) {
                audioEl.src = wordData.phonetics[0].audio;
                audioEl.style.display = "inline-flex";
            } else {
                audioEl.style.display = "none";
            }

            // Show results
            infoTextEl.style.display = "none";
            meaningContainerEl.style.display = "block";
        } else {
            // Unexpected response (e.g., empty array)
            throw new Error("Unexpected API response");
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        infoTextEl.innerText = "Something went wrong. Try another word.";
        infoTextEl.style.display = "block";
        meaningContainerEl.style.display = "none";
        audioEl.style.display = "none";
    }
}

inputEl.addEventListener("keyup", (e) => {
    if (e.target.value.trim() && e.key === "Enter") {
        fetchApi(e.target.value.trim());
    }
});