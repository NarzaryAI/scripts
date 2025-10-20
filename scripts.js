
const newElement = document.createElement('div');
newElement.textContent = 'This element is inserted after the body start.';
newElement.style.backgroundColor = 'lightblue';
newElement.style.padding = '10px';

// Get the body element
const body = document.body;

// Insert the new element after the beginning of the body
body.insertAdjacentElement('afterbegin', newElement);
