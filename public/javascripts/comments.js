const form = document.getElementById('comment-form');
const message = document.getElementById('comment-message');
const button = form.querySelector('button');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    if (button.disabled) {
        return;
    }

    button.disabled = true;
    message.textContent = 'Submitting comment...';

    const name = document.getElementById('name').value;
    const comment = document.getElementById('comment').value;

    try {
        const response = await fetch('/comments/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, comment })
        });

        const data = await response.json();

        message.textContent = data.message;

        if (response.ok) {
            window.location.href = '/comments';
        } else {
            button.disabled = false;
        }
    } catch (error) {
        message.textContent = 'Unable to connect to the server. Please try again later.';
        button.disabled = false;
    }
});