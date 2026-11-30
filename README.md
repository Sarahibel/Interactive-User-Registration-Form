Reflection Questions:

1- How did event.preventDefault() help in handling form submission?

By default, submitting a form makes the browser send the data and reload the page. event.preventDefault() stops that, so my JavaScript can run first: check every field, show error messages, and only show the success message and save the username if everything is valid.

2- What is the difference between HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML5 attributes (required, type="email", minlength, pattern) are written directly in the HTML and give basic validation without any code. JavaScript validation gives more control: I can write custom, friendly error messages, show them next to each field, and check things HTML cannot, like whether Confirm Password matches Password. Using both works best: HTML sets the rules and JavaScript reads the results (with validity) and displays helpful messages.

3- Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

After a successful registration I used localStorage.setItem('username', usernameInput.value). When the page loads, I use localStorage.getItem('username') and, if a value exists, put it in the username field. localStorage is not safe for sensitive data such as passwords because it is stored as plain text, anyone using the browser can see it in Developer Tools, and any JavaScript running on the page can read it.

4- Describe a challenge you faced in implementing the real-time validation and how you solved it.

The Confirm Password field was a challenge. It must match the Password field, but if the user changed the password after typing the confirmation, the old "match" result was wrong. I solved it by also re-running the confirm-password check inside the password field's input listener.

5- How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

I used setCustomValidity() with clear messages that say what to fix (for example, "Username must be at least 4 characters long"). Messages appear while the user types (input event) and again on submit, and they are cleared with setCustomValidity() as soon as the field is valid. On submit, focus moves to the first invalid field.

The colored text came from the code formatting, which is why I removed it here. Your README.md file still has that formatting, so if you want it plain there too, I can update the file for you.

** The interactive user registration form I open index.html in a browser i tried some sample data for testing **
-userName: student1
-Email: samsam@gmail.com
-password and confirmation: Abcdefg1
First try clicking Register with every field empty. Then try a short username like "ab", an email like "test@", and passwords like "Ab1" and "paswword". Change one of the passwords after they match to see the confirmation error. Finally, submit with the sample data and refresh the page to check that the username comes back. Also checked in the Application tab of the developer tools that the username was stored in localStorage.
