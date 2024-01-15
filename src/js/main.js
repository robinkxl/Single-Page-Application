document.addEventListener("DOMContentLoaded", function () {
  const desktop = document.getElementById("desktop");
  const iconBar = createIconBar();
  let zIndexCounter = 1;

  function createWindow (title, content) {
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
    windowBar.textContent = title;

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
    windowContent.innerHTML = content;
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

  // Example: Creating windows on desktop

  const app1Icon = createIcon("Application 1");
  app1Icon.addEventListener("click", function () {
    createWindow("Application 1", "Some Window App");
  });

  const app2Icon = createIcon("Application 2");
  app2Icon.addEventListener("click", function () {
    createWindow("Application 2", "Another Window App");
  });

  function createIcon (title) {
    const icon = document.createElement("div");
    icon.className = "icon";
    icon.textContent = title;

    iconBar.appendChild(icon);

    return icon;
  }
});
