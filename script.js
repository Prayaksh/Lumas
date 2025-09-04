// Making the navbar appear again when the page is scrolled to some extent
const navbar = document.getElementById("navbar");
const firstPage = document.querySelector("#firstpage");
const scrollHeight = firstPage.offsetHeight/4 ;
window.onscroll = function() {
  if (window.pageYOffset > scrollHeight) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
};

document.getElementById("menu-toggle").addEventListener("click", function () {
  document.getElementById("navgroup").classList.toggle("show");
});


/* "#contactme" button glow according to the mouse movement */
const button = document.querySelector('#contactme');

    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse X relative to button
      const y = e.clientY - rect.top;  // Mouse Y relative to button

      const offsetX = (x / rect.width - 0.5) * 30; // Glow moves horizontally
      const offsetY = (y / rect.height - 0.5) * 30; // Glow moves vertically

      button.style.boxShadow = `
        ${offsetX}px ${offsetY}px 40px #007fff,
        ${-offsetX}px ${-offsetY}px 20px #121212
      `;
    });

    button.addEventListener('mouseleave', () => {
      button.style.boxShadow = '0 0 20px #007fff'; // Reset glow
    });






/* For the contact page form */
function openContactForm(){
  const formContainer = document.querySelector(".contactform");
  formContainer.style.display = "block";
}

function closeContactForm(){
  const formContainer = document.querySelector(".contactform");
  formContainer.style.display = "none";
}



















/* for making the design, develop and deploy tab stay */
const designTab = document.querySelector("#designTab");
designTab.classList.add("active");
function tabshift(tabElement){
  const elements = document.querySelectorAll('.tab');
  elements.forEach(el => el.classList.remove('active'));

  tabElement.classList.add("active");

}

/* quotes generator */
const quotes = [
  [
    "The platform's intuitive design and extensive resources helped us launch our website in record time. It's a game-changer for developers and businesses alike!","Alex Johnson" ,"CEO at InnovateTech"
  ],
  [
    "I loved how seamless the integration process was. From designing to deployment, everything felt like a breeze. Highly recommend it!","Mark Chen","Product Manager at BrightWeb Agency"
  ],
  [
    "As a freelance developer, this platform has been my go-to for creating responsive and dynamic websites. It saves time and delivers professional results.","Emily Davis","Freelance Web Developer"
  ],
  [
    "I loved how seamless the integration process was. From designing to deployment, everything felt like a breeze. Highly recommend it!","Priya Sharma","CTO at CodeCraft Solutions"
  ],
  [
    "Their support team is outstanding! They helped us troubleshoot issues quickly, ensuring our project stayed on track. Exceptional service!","Rakesh Patel", "Founder at StartupX"
  ],
  [
    "The platform's flexibility and robust features made our web development process incredibly smooth. We’ve seen a significant boost in our client satisfaction!","Sophia Turner","Design Lead at PixelWorks"
  ],
  [
    "I was amazed by how easy it was to set up complex functionalities with minimal coding. It’s perfect for developers of all skill levels!","Daniel Green","Senior Developer at NextWave Digital"
  ],
  [
    "This platform has transformed the way we handle projects. The built-in tools and integrations are just what every modern web development team needs.","Olivia Martinez","Operations Manager at WebFlow Studio"
  ]
]

/* function randomoutput(array){
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

const randval = randomoutput(quotes)
const randquote = randval[0];
const randname = randval[1];
const randcompany = randval[2]; */


const quote = document.querySelector(".testquotesquote h3");
const quoteName = document.querySelector(".testquotesname2");
const company = document.querySelector(".testquotescompany");

let currentValue = quotes[0];
const intervalTime = 20000;
let i = 0;
setInterval(() => {
    currentValue = quotes[i];
    quote.textContent = currentValue[0];
    quoteName.textContent = currentValue[1];
    company.textContent = currentValue[2];
    i = (i + 1) % quotes.length;
}, intervalTime);
