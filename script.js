document.addEventListener('DOMContentLoaded', function() {
    const lovePercentage = document.getElementById('love-percentage');
    const percentageDisplay = document.getElementById('percentage-display');
    const responseList = document.getElementById('response-list');
    const options = document.querySelectorAll('.option');

    // Update percentage display
    lovePercentage.addEventListener('input', function() {
        percentageDisplay.textContent = this.value + '%';
    });

    // Handle option clicks
    options.forEach(option => {
        option.addEventListener('click', function() {
            const question = this.parentElement.querySelector('p').textContent;
            const answer = this.getAttribute('data-answer');
            const li = document.createElement('li');
            li.textContent = `${question} - ${answer}`;
            responseList.appendChild(li);
        });
    });
});
