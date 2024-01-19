document.addEventListener("DOMContentLoaded", function () {
  const desktop = document.getElementById("desktop");
  const iconBar = createIconBar();
  let zIndexCounter = 1;

  function createWindow (title, content, iconSrc) {
    const windowElement = document.createElement("div");
    windowElement.className = "window";
    windowElement.style.zIndex = zIndexCounter++;

    // Calculate position to stack windows
    const windowCount = document.querySelectorAll('.window').length;
    const offsetX = windowCount * 20;
    const offsetY = windowCount * 20;

    windowElement.style.left = offsetX + "px";
    windowElement.style.top = offsetY + "px";

    const windowBar = document.createElement("div");
    windowBar.className = "window-bar";
    
    // Create an icon element
    const iconElement = document.createElement("img");
    iconElement.src = iconSrc; // Set the icon source
    iconElement.className = "app-icon"; // Add a class for styling
    windowBar.appendChild(iconElement);

    // App name in the window bar
    const titleElement = document.createElement("div");
    titleElement.textContent = title;
    titleElement.className = "app-title";
    windowBar.appendChild(titleElement);

    // Close button (x) in the upper bar
    const closeButton = document.createElement("span");
    closeButton.className = "close-button";
    closeButton.textContent = 'x';
    closeButton.addEventListener("click", function () {
      desktop.removeChild(windowElement);
    });

    windowBar.appendChild(closeButton);
    windowElement.appendChild(windowBar);

    const windowContent = document.createElement("div");
    windowContent.className = "window-content";

    // Create an iframe to load an existing web application
    const iframe = document.createElement("iframe");
    iframe.src = content; // Update content with the URL of a web application
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";

    windowContent.appendChild(iframe);
    windowElement.appendChild(windowContent);

    desktop.appendChild(windowElement);

    makeWindowDraggable(windowElement);
    makeWindowFocusable(windowElement);
  }

  function createIconBar () {
    const iconBar = document.createElement("div");
    iconBar.className = "icon-bar";
    desktop.appendChild(iconBar);

    return iconBar;
  }

  function makeWindowDraggable (windowElement) {
    let offsetX, offsetY;
    let isDragging = false;

    windowElement.addEventListener("mousedown", function (e) {
      isDragging = true;
      offsetX = e.clientX - windowElement.getBoundingClientRect().left;
      offsetY = e.clientY - windowElement.getBoundingClientRect().top;

      windowElement.style.transition = "none";
      windowElement.style.zIndex = zIndexCounter++;

      window.addEventListener("mousemove", dragWindow);
      window.addEventListener("mouseup", function () {
        isDragging = false;
        windowElement.style.transition = "all 0.3s";
        window.removeEventListener("mousemove", dragWindow);
      });
    });

    function dragWindow (e) {
      if (isDragging) {
        const x = e.clientX - offsetX;
        const y = e.clientY - offsetY;
        windowElement.style.left = x + "px";
        windowElement.style.top = y + "px";
      }
    }
  }

  function makeWindowFocusable (windowElement) {
    windowElement.addEventListener("mousedown", function () {
      windowElement.style.zIndex = zIndexCounter++;
    });
  }

  // Create window applications on desktop

  const memoryGameIcon = createIcon("Memory Game", "../img/memorygame.png");
  memoryGameIcon.addEventListener("click", function () {
    createWindow("Memory Game", "HTML structure of memory game", "../img/memorygame.png");
  });

  const messagesIcon = createIcon("Messages", "../img/messages.png");
  messagesIcon.addEventListener("click", function () {
    createWindow("Messages", "HTML structure of messages", "../img/messages.png");
  });

  const quizIcon = createIcon("Quiz", "../img/quiz.png");
  quizIcon.addEventListener("click", function () {
    // run the server for the quiz and use the given url
    createWindow("Quiz", "http://localhost:4173/", "../img/quiz.png");
  });

  function createIcon (title, iconSrc) {
    const icon = document.createElement("div");
    icon.className = "icon";

    const iconImage = document.createElement("img");
    iconImage.src = iconSrc;
    icon.appendChild(iconImage);

    // Add title as a data attribute for tooltip
    icon.setAttribute("data-title", title);

    iconBar.appendChild(icon);

    // Add event listener to show tooltip on hover
    icon.addEventListener("mouseenter", function () {
      showTooltip(icon);
    });

    // Add event listener to hide tooltip on mouse leave
    icon.addEventListener("mouseleave", function () {
      hideTooltip();
    });

    return icon;
  }

  function showTooltip (icon) {
    const title = icon.getAttribute("data-title");
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    tooltip.textContent = title;
    document.body.appendChild(tooltip);

    const iconRect = icon.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    const left = iconRect.left + iconRect.width / 2 - tooltipRect.width / 2;
    const top = iconRect.top - tooltipRect.height - 5;

    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
  }

  function hideTooltip () {
    const tooltips = document.querySelectorAll(".tooltip");
    tooltips.forEach((tooltip) => {
      document.body.removeChild(tooltip);
    });
  }
});
