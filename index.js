const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2508-FTB-ET-WEB-FT";
const RESOURCES = "/events";
const API = BASE + COHORT + RESOURCES;

let events = [];
let selectedEvent = null;

async function getEvents() {
  try {
    const res = await fetch(API);
    const json = await res.json();
    events = json.data;
    console.log(events);
  } catch (err) {
    console.log(err);
  }
  render();
}

async function getEvent(id) {
  try {
    const res = await fetch(`${API}/${id}`);
    const json = await res.json();
    selectedEvent = json.data;
    console.log(selectedEvent);
  } catch (err) {
    console.log(err);
  }
}

function eventListItem(event) {
  const li = document.createElement("li");
  li.innerHTML = `
    <a href= "#selection">${event.name}</a>`;
  li.addEventListener("click", async function () {
    await getEvent(event.id);
    render();
  });
  return li;
}

function eventList() {
  const ul = document.createElement("ul");
  ul.classList.add("line-up");
  const $events = events.map(eventListItem);
  ul.replaceChildren(...$events);
  return ul;
}

function eventDetails() {
  if (!selectedEvent) {
    const p = document.createElement("p");
    p.textContent = "Please select a Party to learn more.";
    return p;
  }

  const section = document.createElement("section");
  section.classList.add("event");
  section.innerHTML = `
    <h3>${selectedEvent.name} ${selectedEvent.id}</h3>
     <p>${selectedEvent.date}</p>
     <p> ${selectedEvent.location}</p>
     <p> ${selectedEvent.description}</p>
     `;
  return section;
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <h1> Party Planner</h1>
    <main>
        <section>
           <h2>Upcoming Parties</h2>
           <div id= "party-list"></div>
        </section>
        <section id= "selection">
           <h2>Party Details</h2>
           <div id= "party-details"></div>
        </section>
    </main>
`;
  app.querySelector("#party-list").replaceWith(eventList());
  app.querySelector("#party-details").replaceWith(eventDetails());
}

async function init() {
  await getEvents();
  render();
}

init();
