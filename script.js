let form = document.getElementById('akanForm')
form.addEventListener(('submit'), (e) => {
    e.preventDefault();

    let birthdate = document.getElementById('birthdate').value;
    let gender = document.querySelector("input[name='gender']:checked");

    if (!birthdate || !gender) {
        alert('Please enter your birthdate and gender');
        return;
    }
    gender = gender.value;

    let dateObj = new Date(birthdate);
    let dayofWeek = dateObj.getDay();


    let maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    let femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

    let akanName = gender === 'male' ? maleNames[dayofWeek] : femaleNames[dayofWeek];

    let result = document.getElementById('result');
    result.textContent = `You were born on a ${dateObj.toLocaleDateString('en-US', { weekday: 'long' })}.Name is ${akanName}`;
})