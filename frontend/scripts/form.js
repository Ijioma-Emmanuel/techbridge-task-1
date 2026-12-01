const accessForm = document.querySelector('#access-form');

accessForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const fullName = document.querySelector('#intern-name').value.trim();
    const email = document.querySelector('#intern-email').value.trim();


    if (!fullName || !email) {
    return;
 }

 const formattedName = fullName
    .toLowerCase()
    .split(' ')
    .map(name => name.charAt(0).toUpperCase() + name.slice(1))
    .join(' ');

    // Save intern details
    localStorage.setItem('internName', formattedName);
    localStorage.setItem('internEmail', email);

    // Navigate to dashboard
    window.location.href = 'dashboard.html';

});