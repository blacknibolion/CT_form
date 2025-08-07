document.addEventListener('DOMContentLoaded', () => {

    //  Form and response message declarations
    // These elements are available after the DOM is fully loaded
    const form = document.getElementById('PostForm') as HTMLFormElement;
    const responseMessage = document.getElementById("responseMessage") as HTMLElement;

    // Event listener for form submission
    form.addEventListener('submit',async(event)=>{

        
        event.preventDefault();
        const Firstname = (document.getElementById('Firstname') as HTMLInputElement).value;
        const Lastname = (document.getElementById('Lastname') as HTMLInputElement).value;
        const Email = (document.getElementById('Email') as HTMLInputElement).value;
        const Post = (document.getElementById('Post') as HTMLInputElement).value;

        const payload = {
            Firstname,
            Lastname,
            Email,
            Post
        };

        // connect to the backend API
        try {
            const response = await fetch('http://localhost:5290/api/PostForm/submit', {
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
            responseMessage.innerText = "Form submitted successfully ✅"
            responseMessage.style.color = 'green';

            form.reset(); // Reset the form fields
        } 
        catch (error) {
            console.error('Error:', error);
            responseMessage.innerText = "There was an error submitting the form. ❌"
            responseMessage.style.color = 'red';
           
        }
    });
});