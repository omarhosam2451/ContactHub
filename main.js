var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var email = document.getElementById("email");
var adress = document.getElementById("adress");
var notes = document.getElementById("notes");
var favourite = document.getElementById("favourite");
var emergency = document.getElementById("emergency");
var group = document.getElementById("group");

var contactList = [];
var favouriteItemsArray = [];
var emergencyItemsArray = [];

if (localStorage.getItem("userInformation")) {
    contactList = JSON.parse(localStorage.getItem("userInformation"));
    populateFavouriteItems();
    populateEmergencyItems();
    displayAll();
    displayFavourite();
    displayEmergency();
}
function addInformation() {
    var userInformation = {
        name: fullName.value,
        phone: phoneNumber.value,
        email: email.value,
        adress: adress.value,
        notes: notes.value,
        favourite: favourite.checked,
        emergency: emergency.checked,
        group: group.value,
    };

    contactList.push(userInformation);
    localStorage.setItem("userInformation", JSON.stringify(contactList));

    populateFavouriteItems();
    populateEmergencyItems();
    displayAll();
    displayFavourite();
    displayEmergency();
    clearForm();
}

function clearForm() {
    fullName.value = "";
    phoneNumber.value = "";
    email.value = "";
    adress.value = "";
    notes.value = "";
    group.value = "";
    favourite.checked = false;
    emergency.checked = false;
}

function displayAll() {
    var box = ``;

    for (let i = 0; i < contactList.length; i++) {
        box += `
        <div class="col">
          <div class="inner hover-shadow p-3 border rounded-3 bg-white mb-2">
            <div class="d-flex flex-wrap justify-content-start ">
              <div class="p-3 bg-blue rounded-2 fw-bold text-white me-2">
                ${contactList[i].name.slice(0, 2)}
              </div>
              <div>
                <p class="fw-bold">${contactList[i].name}</p>
                <small class="fs-small">
                  <i class="fa-solid fa-phone bf bg-light-blue blue"></i>
                </small>
                <small class="opacity-75">${contactList[i].phone}</small>
              </div>
            </div>

            <div class="d-inline-block p-1 fs-small my-2 bg-light-blue rounded-3 me-2">
              <i class="fa-solid fa-envelope blue"></i>
            </div>
            <span>${contactList[i].email}</span>
            <br>

            <div class="d-inline-block p-1 fs-small my-2 bg-light-red rounded-3 me-2">
              <i class="fa-solid fa-location-dot red"></i>
            </div>
            <span>${contactList[i].adress}</span>

            <div class="">
              <span class="badge bg-light-blue blue">${contactList[i].group}</span>
            </div>

            <div class="bg-main border-top py-3 mt-2">
              <div class="d-flex flex-wrap justify-content-between">
                <div>
                  <span class="p-2 bg-light-green rounded-3">
                    <i class="fa-solid fa-phone green"></i>
                  </span>
                  <span class="p-2 bg-light-red rounded-3 mx-2">
                    <i class="fa-solid fa-envelope red"></i>
                  </span>
                </div>

                <div>
                  <span class="p-2 bg-icon icon-color rounded-3 icon-hover">
                    <i class="fa-solid fa-star"></i>
                  </span>
                  <span class="p-2 rounded-3 mx-2 icon-hover">
                   <i class="fa-regular fa-heart"></i>
                  </span>
                  <span class="p-2 rounded-3 mx-2 icon-hover " onclick="updataItem(${i}) "   data-bs-toggle="modal" data-bs-target="#exampleModal">
                    <i class="fa-solid fa-pencil icon-color"></i>
                  </span>
                  <span class="p-2 rounded-3 mx-2"  onclick="remove(${i})">
                    <i class="fa-solid fa-trash icon-hover"></i>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
        `;
    } document.getElementById("total").innerHTML = contactList.length


    document.getElementById("cards").innerHTML = box;
}

function displayFavourite() {
    var boxFavourite = ``;

    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].favourite === true) {
            boxFavourite += `
            <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3">
              <div class="d-flex align-items-center">
                <div>
                  <h6 class="mb-0 fw-semibold">${contactList[i].name}</h6>
                  <p class="mb-0 text-muted small">${contactList[i].phone}</p>
                </div>
              </div>
              <div class="rounded-circle d-flex align-items-center justify-content-center" style="width: 45px; height: 45px;">
                <i class="fa-solid fa-phone text-success"></i>
              </div>
            </div>
            `;
    document.getElementById("favNumber").innerHTML =favouriteItemsArray.length;
        }
    }

    document.getElementById("favouriteCard").innerHTML = boxFavourite;
}


function displayEmergency() {
    var boxEmergency = ``;

    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency === true) {
            boxEmergency += `
            <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3">
              <div class="d-flex align-items-center">
                <div>
                  <h6 class="mb-0 fw-semibold">${contactList[i].name}</h6>
                  <p class="mb-0 text-muted small">${contactList[i].phone}</p>
                </div>
              </div>
              <div class="rounded-circle d-flex align-items-center justify-content-center" style="width: 45px; height: 45px;">
                <i class="fa-solid fa-phone text-success"></i>
              </div>
            </div>
            `;
        }
    }

    document.getElementById("emergencyCard").innerHTML = boxEmergency;
    document.getElementById("emerNumber").innerHTML = emergencyItemsArray.length; // move outside loop
}
function populateEmergencyItems() {
    emergencyItemsArray = [];
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency) {
            emergencyItemsArray.push(contactList[i]);
        }
    }
}
function populateFavouriteItems() {
    favouriteItemsArray = [];
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].favourite) {
            favouriteItemsArray.push(contactList[i]);
        }
    }
}function remove(iremove){
    contactList.splice(iremove, 1);
    populateFavouriteItems();
    populateEmergencyItems();
    displayAll();
    displayFavourite();
    displayEmergency();
    localStorage.setItem("userInformation", JSON.stringify(contactList)); 
}
var update;
function updataItem(iupdate) {
    update = iupdate; 
    document.getElementById("addContact").classList.replace("d-block", "d-none");
    document.getElementById("updateContact").classList.replace("d-none", "d-block");
    fullName.value = contactList[iupdate].name;
    phoneNumber.value = contactList[iupdate].phone;
    email.value = contactList[iupdate].email;
    adress.value = contactList[iupdate].adress;
    notes.value = contactList[iupdate].notes;
    favourite.checked = contactList[iupdate].favourite;
    emergency.checked = contactList[iupdate].emergency;
    group.value = contactList[iupdate].group;
}
function changeItem() {
    if (update !== null) {
        contactList[update] = {
            name: fullName.value,
            phone: phoneNumber.value,
            email: email.value,
            adress: adress.value,
            notes: notes.value,
            favourite: favourite.checked,
            emergency: emergency.checked,
            group: group.value
        };
        localStorage.setItem("userInformation", JSON.stringify(contactList));
        populateFavouriteItems();
        populateEmergencyItems();
        displayAll();
        displayFavourite();
        displayEmergency();
        clearForm();
        document.getElementById("addContact").classList.replace("d-none", "d-block");
        document.getElementById("updateContact").classList.replace("d-block", "d-none");
        update = null; 
    }
}var searched = document.getElementById("search");
function search() {
    var box = ``;
    
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].name.toLowerCase().includes(searched.value.toLowerCase()) ||
            contactList[i].phone.includes(searched.value) ||
            contactList[i].email.toLowerCase().includes(searched.value.toLowerCase())) {
            
            box += `
                <div class="col">
                    <div class="inner hover-shadow p-3 border rounded-3 bg-white mb-2">
                        <div class="d-flex flex-wrap justify-content-start ">
                            <div class="p-3 bg-blue rounded-2 fw-bold text-white me-2">
                                ${contactList[i].name.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <p class="fw-bold">${contactList[i].name}</p>
                                <small class="fs-small">
                                    <i class="fa-solid fa-phone bf bg-light-blue blue"></i>
                                </small>
                                <small class="opacity-75">${contactList[i].phone}</small>
                            </div>
                        </div>

                        <div class="d-inline-block p-1 fs-small my-2 bg-light-blue rounded-3 me-2">
                            <i class="fa-solid fa-envelope blue"></i>
                        </div>
                        <span>${contactList[i].email}</span>
                        <br>

                        <div class="d-inline-block p-1 fs-small my-2 bg-light-red rounded-3 me-2">
                            <i class="fa-solid fa-location-dot red"></i>
                        </div>
                        <span>${contactList[i].adress}</span>

                        <div class="">
                            <span class="badge bg-light-blue blue">${contactList[i].group}</span>
                        </div>

                        <div class="bg-main border-top py-3 mt-2">
                            <div class="d-flex flex-wrap justify-content-between">
                                <div>
                                    <span class="p-2 bg-light-green rounded-3">
                                        <i class="fa-solid fa-phone green"></i>
                                    </span>
                                    <span class="p-2 bg-light-red rounded-3 mx-2">
                                        <i class="fa-solid fa-envelope red"></i>
                                    </span>
                                </div>

                                <div>
                                    <span class="p-2 bg-icon icon-color rounded-3 icon-hover">
                                        <i class="fa-solid fa-star"></i>
                                    </span>
                                    <span class="p-2 rounded-3 mx-2 icon-hover">
                                        <i class="fa-regular fa-heart"></i>
                                    </span>
                                    <span class="p-2 rounded-3 mx-2 icon-hover" onclick="updataItem(${i})" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                        <i class="fa-solid fa-pencil icon-color"></i>
                                    </span>
                                    <span class="p-2 rounded-3 mx-2" onclick="remove(${i})">
                                        <i class="fa-solid fa-trash icon-hover"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    document.getElementById("cards").innerHTML = box;
}