// Common functions for PLBD-Tools
// Author: Darius Lingė 
// 2024 09 23 -  
//

function showHelp(pageFile) {                                         // Show help text (<div>)
  let helpEl = document.getElementById("help-page");
  if (helpEl.innerHTML.length < 1) {
    let closeEl = document.createElement("img");
    closeEl.setAttribute("src", "/site-images/icon_close_16x16.png");
    closeEl.setAttribute("class", "help-close");
    closeEl.setAttribute("onclick", "closeHelp()");
    closeEl.setAttribute("title", "Close help");
    fetch(pageFile)
      .then(response => { return response.text() })
        .then(text => {
          let textEl = document.createElement("div");
          textEl.innerHTML = text;
          helpEl.appendChild(closeEl);
          helpEl.appendChild(textEl);
          helpEl.style.display = "block";
        });
  }
  else {
    closeHelp();
  }
} 

function closeHelp() {                                                // Make help <div> unvisible
  let helpEl = document.getElementById("help-page");
  helpEl.innerHTML = "";
  helpEl.style.display = "none";
} 

