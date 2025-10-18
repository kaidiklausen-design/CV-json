const fnamespan = document.querySelector('#fname');
const lnamespan = document.querySelector('#lname');
const agespan = document.querySelector('#age');
const emailspan = document.querySelector('#email');
const skillslist = document.querySelector('#skills');
const languageslist = document.querySelector('#languages');


 window.onload = () => {



    fetch('profile.json')
    .then(response => response.json())
    .then(data => {
    

        console.log(data);

        fnamespan.textContent = data.fname;
        lnamespan.textContent = data.lname;
        agespan.textContent = data.age;
        emailspan.textContent = data.email;


        for(let i = 0; i < data.skills.length; i++) {
            let li = document.createElement('li');
            li.innerHTML = data.skills[i];
        
            skillslist.appendChild(li);

        }


        for (let i = 0; i < data.languages.length; i++) {
            let li = document.createElement('li');
            li.innerHTML = data.languages[i];

            languageslist.appendChild(li);
    }







    })



}
