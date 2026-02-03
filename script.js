const userCards = document.querySelector('.user-cards');

fetch('https://randomuser.me/api/?results=500')
  .then(response => response.json())
    .then(data => {
        data.results.forEach(user => {
            // parent div
const card = document.createElement("div");
card.className = "bg-gray-800 rounded-lg shadow-lg p-6 w-80";

// image
const img = document.createElement("img");
img.src = user.picture.large;
img.alt = "User";
img.className = "w-24 h-24 rounded-full mx-auto mb-4";

// name
const name = document.createElement("h2");
name.textContent = user.name.first + " " + user.name.last;
name.className = "text-2xl font-bold text-center text-white mb-2";

// role
const email = document.createElement("p");
email.innerText = user.email;
email.className = "text-center text-gray-400 mb-4";

// description
const age = document.createElement("p");
age.innerText = user.dob.age + " years old";
age.className = "text-center text-gray-500 text-sm mb-6";

// city
const city = document.createElement("p");
city.innerText = user.location.city + ", " + user.location.country;
city.className = "text-center text-gray-500 text-sm mb-6";

// button
const btn = document.createElement("button");
btn.innerText = "Follow";
btn.className =
  "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded";

// append children
card.append(img, name, email, age, city, btn);

// add to body (or any container)
userCards.appendChild(card);


        })
        

            
        })
    .catch(error => console.error('Error fetching user data:', error));