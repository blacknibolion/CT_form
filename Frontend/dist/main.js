"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
document.addEventListener('DOMContentLoaded', () => {
    //  Form and response message declarations
    // These elements are available after the DOM is fully loaded
    const form = document.getElementById('PostForm');
    const responseMessage = document.getElementById("responseMessage");
    // Event listener for form submission
    form.addEventListener('submit', (event) => __awaiter(void 0, void 0, void 0, function* () {
        event.preventDefault();
        const Firstname = document.getElementById('Firstname').value;
        const Lastname = document.getElementById('Lastname').value;
        const Email = document.getElementById('Email').value;
        const Post = document.getElementById('Post').value;
        const payload = {
            Firstname,
            Lastname,
            Email,
            Post
        };
        // connect to the backend API
        try {
            const response = yield fetch('http://localhost:5290/api/PostForm/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            //const data = await response.json();
            responseMessage.classList.remove("d-none");
            responseMessage.innerText = "Form submitted successfully ✅";
            responseMessage.style.color = 'green';
            form.reset(); // Reset the form fields
        }
        catch (error) {
            console.error('Error:', error);
            responseMessage.innerText = "There was an error submitting the form. ❌";
            responseMessage.style.color = 'red';
        }
    }));
});
