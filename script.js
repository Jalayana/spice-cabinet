let spices = [];
let containers = [];

//Retrieving previously saved inventory and updating spices and containers arrays
const storedInventory = localStorage.getItem("inventory");
const savedData = JSON.parse(storedInventory);

if (savedData !== null) {
  spices = savedData.spices;
  containers = savedData.containers;
}

renderSpiceRack(spices);

//Saving the current inventory to localStorage
function saveInventory() {
  const inventory = {
    spices,
    containers,
  };

  localStorage.setItem("inventory", JSON.stringify(inventory));
}

//Get all containers associated with the target spice ID
function getContainersBySpiceId(spiceId) {
  const matchingContainers = containers.filter(
    (container) => container.spiceId === spiceId,
  );
  return matchingContainers;
}

//Create an amount dropdown menu
function createAmountDropdown(dropdownId, selectedAmount) {
  const amountDropDownMenu = document.createElement("select");
  amountDropDownMenu.id = dropdownId;
  amountDropDownMenu.classList.add("amount-drop-down");

  const fullOption = document.createElement("option");
  fullOption.setAttribute("value", "full");
  fullOption.textContent = "Full";
  fullOption.selected = selectedAmount === "full";
  amountDropDownMenu.append(fullOption);

  const threeQuartersOption = document.createElement("option");
  threeQuartersOption.setAttribute("value", "three-quarters");
  threeQuartersOption.textContent = "3/4";
  threeQuartersOption.selected = selectedAmount === "three-quarters";
  amountDropDownMenu.append(threeQuartersOption);

  const halfOption = document.createElement("option");
  halfOption.setAttribute("value", "half");
  halfOption.textContent = "Half";
  halfOption.selected = selectedAmount === "half";
  amountDropDownMenu.append(halfOption);

  const quarterOption = document.createElement("option");
  quarterOption.setAttribute("value", "quarter");
  quarterOption.textContent = "1/4";
  quarterOption.selected = selectedAmount === "quarter";
  amountDropDownMenu.append(quarterOption);

  const emptyOption = document.createElement("option");
  emptyOption.setAttribute("value", "empty");
  emptyOption.textContent = "Empty";
  emptyOption.selected = selectedAmount === "empty";

  amountDropDownMenu.append(emptyOption);

  return amountDropDownMenu;
}

const containerList = document.querySelector("#container-list");

//Render the container list for the detailed menu
function renderContainerList(containers) {
  //Clear previously rendered containers
  containerList.innerHTML = "";

  //Update container count
  const containerCount = document.querySelector("#container-count");

  if (containers.length === 1) {
    containerCount.textContent = `${containers.length} container`;
  } else {
    containerCount.textContent = `${containers.length} containers`;
  }

  //Build details for each container
  containers.forEach((container) => {
    const containerDetails = document.createElement("article");

    containerDetails.classList.add("container-item");
    containerDetails.setAttribute("data-container-id", container.containerId);

    const topRow = document.createElement("div");
    topRow.classList.add("top-row");
    const brandName = document.createElement("h4");
    brandName.textContent = container.brand;
    topRow.append(brandName);

    //Build dropdown menu
    const amountSection = document.createElement("div");
    amountSection.classList.add("amount-section");
    const amountLabel = document.createElement("label");
    amountLabel.setAttribute("for", `amount-${container.containerId}`);
    amountLabel.textContent = "Amount Remaining: ";
    amountSection.append(amountLabel);

    const amountDropDownMenu = createAmountDropdown(
      `amount-${container.containerId}`,
      container.amount,
    );

    amountSection.append(amountDropDownMenu);

    // Build expiration date section
    const expirationDateSection = document.createElement("div");
    expirationDateSection.classList.add("expiration-section");
    const expirationDateLabel = document.createElement("label");
    expirationDateLabel.setAttribute(
      "for",
      `expiration-${container.containerId}`,
    );
    expirationDateLabel.textContent = "Expiration Date: ";
    expirationDateSection.append(expirationDateLabel);

    const expirationDateInput = document.createElement("input");
    expirationDateInput.classList.add("expiration-date");
    expirationDateInput.type = "date";
    expirationDateInput.id = `expiration-${container.containerId}`;
    expirationDateInput.value = container.expirationDate;
    expirationDateSection.append(expirationDateInput);

    containerDetails.append(topRow);
    containerDetails.append(amountSection);
    containerDetails.append(expirationDateSection);

    const bottomRow = document.createElement("div");
    bottomRow.classList.add("bottom-row");

    const addContainerButton = document.createElement("button");
    addContainerButton.setAttribute("type", "button");
    addContainerButton.classList.add("add-container-btn");
    addContainerButton.textContent = "+ Add Another";

    const removeContainerButton = document.createElement("button");
    removeContainerButton.setAttribute("type", "button");
    removeContainerButton.classList.add("remove-container-btn");
    removeContainerButton.textContent = "Remove";

    bottomRow.append(removeContainerButton);
    bottomRow.append(addContainerButton);

    containerDetails.append(bottomRow);
    containerList.append(containerDetails);
  });
}

//Handle amount drop-down menu change
containerList.addEventListener("change", (event) => {
  if (event.target.classList.contains("amount-drop-down")) {
    const containerArticle = event.target.parentElement.parentElement;

    const containerId = Number(
      containerArticle.getAttribute("data-container-id"),
    );

    const containerToUpdate = containers.find((container) => {
      return container.containerId === containerId;
    });

    if (containerToUpdate) {
      containerToUpdate.amount = event.target.value;
      saveInventory();
    }
  }
});

//Handle Expiration Date change
containerList.addEventListener("change", (event) => {
  if (event.target.classList.contains("expiration-date")) {
    const containerArticle = event.target.parentElement.parentElement;

    const containerId = Number(
      containerArticle.getAttribute("data-container-id"),
    );

    const containerToUpdate = containers.find((container) => {
      return container.containerId === containerId;
    });

    if (containerToUpdate) {
      containerToUpdate.expirationDate = event.target.value;
      saveInventory();
    }
  }
});

function generateUniqueSpiceId() {
  let uniqueSpiceId = Math.floor(Math.random() * 500 + 1);
  let existingSpiceIdCheck = spices.some((spice) => {
    return uniqueSpiceId === spice.spiceId;
  });

  while (existingSpiceIdCheck) {
    uniqueSpiceId = Math.floor(Math.random() * 500 + 1);

    existingSpiceIdCheck = spices.some((spice) => {
      return uniqueSpiceId === spice.spiceId;
    });
  }

  return uniqueSpiceId;
}

function generateUniqueId() {
  let uniqueId = Math.floor(Math.random() * 1000 + 1);

  let existingIdCheck = containers.some((container) => {
    return uniqueId === container.containerId;
  });

  while (existingIdCheck) {
    uniqueId = Math.floor(Math.random() * 1000 + 1);

    existingIdCheck = containers.some((container) => {
      return uniqueId === container.containerId;
    });
  }

  return uniqueId;
}

//Handle Add Another button
containerList.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-container-btn")) {
    const articleElement = event.target.parentElement.parentElement;

    const articleElementId = Number(
      articleElement.getAttribute("data-container-id"),
    );

    const commonContainer = containers.find((container) => {
      return container.containerId === articleElementId;
    });

    if (commonContainer) {
      const newContainer = {};
      newContainer.containerId = generateUniqueId();
      newContainer.spiceId = commonContainer.spiceId;
      newContainer.brand = commonContainer.brand;
      newContainer.amount = "full";
      newContainer.expirationDate = commonContainer.expirationDate;
      newContainer.firstReminderHandled = false;

      containers.push(newContainer);

      const matchingSpiceContainers = getContainersBySpiceId(
        commonContainer.spiceId,
      );
      saveInventory();
      renderContainerList(matchingSpiceContainers);
    }
  }
});

//Handle the Remove button
containerList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-container-btn")) {
    const articleElement = event.target.parentElement.parentElement;

    const containerId = Number(
      articleElement.getAttribute("data-container-id"),
    );

    const containerToRemove = containers.find((container) => {
      return container.containerId === containerId;
    });

    if (containerToRemove) {
      const matchingSpiceId = containerToRemove.spiceId;

      containers = containers.filter((container) => {
        return container.containerId !== containerId;
      });

      const matchingSpiceContainers = getContainersBySpiceId(matchingSpiceId);

      //Check if there are any containers left of a particular spice
      if (matchingSpiceContainers.length === 0) {
        spices = spices.filter((spice) => {
          return spice.spiceId !== matchingSpiceId;
        });

        selectedSpiceId = null;
        spiceDetailsElement.hidden = true;
      }
      saveInventory();
      renderSpiceRack(spices);
      renderContainerList(matchingSpiceContainers);
    }
  }
});

// Handle opening the spice details menu
const spiceRackElement = document.querySelector(".spice-rack");

let selectedSpiceId;
const spiceDetailsElement = document.querySelector("#spice-details");

spiceRackElement.addEventListener("click", (event) => {
  const clickedSpice = event.target.closest(".spice-item");

  if (clickedSpice) {
    const spiceId = Number(clickedSpice.getAttribute("data-spice-id"));

    const selectedSpice = spices.find((spice) => {
      return spice.spiceId === spiceId;
    });

    if (selectedSpice) {
      const matchingSpiceContainers = getContainersBySpiceId(
        selectedSpice.spiceId,
      );

      selectedSpiceId = selectedSpice.spiceId;

      spiceDetailsElement.hidden = false;

      const detailSpiceName = document.querySelector("#detail-spice-name");
      detailSpiceName.textContent = selectedSpice.name;

      renderContainerList(matchingSpiceContainers);
    }
  }
});

//Handle the details menu close button
const closeButtonElement = document.querySelector("#close-details-btn");

closeButtonElement.addEventListener("click", () => {
  spiceDetailsElement.hidden = true;
  selectedSpiceId = null;
});

//Render spice rack
function renderSpiceRack(spicesToDisplay) {
  const spiceRack = document.querySelector(".spice-rack");

  spiceRack.innerHTML = "";

  const shelfCapacity = 5;

  let numberOfShelves = Math.ceil(spicesToDisplay.length / shelfCapacity);

  if (numberOfShelves < 3) {
    numberOfShelves = 3;
  }

  for (let i = 0; i < numberOfShelves; i++) {
    const shelfElement = document.createElement("div");
    shelfElement.classList.add("shelf");

    spiceRack.append(shelfElement);
  }

  // Create spice buttons and assign them to shelves
  const shelves = spiceRack.querySelectorAll(".shelf");

  spicesToDisplay.forEach((spice, index) => {
    const spiceButton = document.createElement("button");
    spiceButton.classList.add("spice-item");
    spiceButton.setAttribute("type", "button");
    spiceButton.setAttribute("data-spice-id", spice.spiceId);

    const spiceJar = document.createElement("span");
    spiceJar.classList.add("spice-jar");

    const jarLid = document.createElement("span");
    jarLid.classList.add("jar-lid");
    spiceJar.append(jarLid);

    const jarBody = document.createElement("span");
    jarBody.classList.add("jar-body");
    const spiceContents = document.createElement("span");
    spiceContents.classList.add("spice-contents");
    jarBody.append(spiceContents);
    const jarLabel = document.createElement("span");
    jarLabel.classList.add("jar-label");
    jarLabel.textContent = spice.name;
    jarBody.append(jarLabel);

    spiceJar.append(jarBody);

    spiceButton.append(spiceJar);

    const spiceName = document.createElement("span");
    spiceName.classList.add("spice-name");
    spiceName.textContent = spice.name;

    spiceButton.append(spiceName);

    const assignedShelf = Math.floor(index / shelfCapacity);

    shelves[assignedShelf].append(spiceButton);
  });
}

//Create amount dropdown for Add Spice form
const addSpiceDropdown = document.querySelector("#amount-dropdown-container");
const dropdown = createAmountDropdown("spice-amount", "full");
addSpiceDropdown.append(dropdown);

//Handle Add Spice button
const addSpiceBtn = document.querySelector("#add-spice-btn");
const addSpiceSection = document.querySelector("#add-spice-form");
const addSpiceForm = document.querySelector("#spice-form");

addSpiceBtn.addEventListener("click", () => {
  addSpiceSection.hidden = false;
});

const cancelSpiceBtn = document.querySelector("#cancel-spice-btn");
cancelSpiceBtn.addEventListener("click", () => {
  addSpiceSection.hidden = true;
  addSpiceForm.reset();
});

//Handle add spice form submission
addSpiceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const spiceNameElement = document.querySelector("#spice-name");
  const spiceName = spiceNameElement.value;

  const spiceBrandElement = document.querySelector("#spice-brand");
  const spiceBrand = spiceBrandElement.value;

  const quantityElement = document.querySelector("#quantity");
  const quantity = Number(quantityElement.value);

  const amountElement = document.querySelector("#spice-amount");
  const amount = amountElement.value;

  const expirationDateElement = document.querySelector("#expiration-date");
  const expirationDate = expirationDateElement.value;

  const existingSpice = spices.find((spice) => {
    return spiceName.toLowerCase() === spice.name.toLowerCase();
  });

  let spiceId;

  if (existingSpice === undefined) {
    const newSpice = {
      name: spiceName,
      spiceId: generateUniqueSpiceId(),
    };

    spices.push(newSpice);
    spiceId = newSpice.spiceId;

    renderSpiceRack(spices);
  } else {
    spiceId = existingSpice.spiceId;
  }

  //Create new container objects
  for (let i = 0; i < quantity; i++) {
    const newContainer = {
      containerId: generateUniqueId(),
      spiceId: spiceId,
      brand: spiceBrand,
      amount: amount,
      expirationDate: expirationDate,
      firstReminderHandled: false,
    };

    containers.push(newContainer);
  }

  saveInventory();

  if (selectedSpiceId === spiceId) {
    const matchingContainers = getContainersBySpiceId(spiceId);
    renderContainerList(matchingContainers);
  }
  addSpiceSection.hidden = true;
  addSpiceForm.reset();
});

const notFoundMessage = document.querySelector("#no-spices-message");

//Filters spices by name and renders matching results
function searchSpices(query) {
  query = query.toLowerCase().trim();

  const matchingSpice = spices.filter((spice) => {
    return spice.name.toLowerCase().includes(query);
  });

  if (matchingSpice.length === 0) {
    notFoundMessage.hidden = false;
  } else {
    notFoundMessage.hidden = true;
  }
  renderSpiceRack(matchingSpice);
}

//Build live spice search
const searchInputElement = document.querySelector("#spice-search");

searchInputElement.addEventListener("input", () => {
  searchSpices(searchInputElement.value);
});

// Handle search form submission
const spiceSearchForm = document.querySelector("#spice-search-form");

spiceSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  searchSpices(searchInputElement.value);
});
