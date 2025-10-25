document.getElementById('welcome-button').addEventListener('click', function() {
    alert("Hello, welcome to my personal web page! Glad you stopped by.");
});

const profilePic = document.getElementById('profile-pic');
const originalBgColor = document.body.style.backgroundColor;

profilePic.addEventListener('mouseover', function() {
    document.body.style.backgroundColor = '#fffacd';
});

profilePic.addEventListener('mouseout', function() {
    document.body.style.backgroundColor = originalBgColor;
});