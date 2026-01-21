
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;
const iconSpan = document.getElementById('icon');
const btnTextSpan = document.getElementById('btn-text');

const savedTheme = localStorage.getItem('theme');


if (savedTheme === 'light') {
    body.classList.add('light-mode');
    updateButton(true);
}


toggleButton.addEventListener('click', () => {

    body.classList.toggle('light-mode');
    
   
    const isLightMode = body.classList.contains('light-mode');
    
 
    updateButton(isLightMode);
    
  
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});


function updateButton(isLight) {
    if (isLight) {
        iconSpan.textContent = '🌙';
        btnTextSpan.textContent = 'Dark Mode';
    } else {
        iconSpan.textContent = '☀️';
        btnTextSpan.textContent = 'Light Mode';
    }
}