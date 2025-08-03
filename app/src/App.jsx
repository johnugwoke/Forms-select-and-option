import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {

    // Accessing the data from each [input]
  function signUp(formData) {
    const email = formData.get("email")
    const password = formData.get("password")
    const employmentStatus = formData.get("employmentStatus")
    const description = formData.get("description")
    const dietaryRestrutions = formData.getAll("dietaryRestrutions") //[getAll]= This help us get all the values of the three checkbox.IF all is selected at once. 
    const favColor = formData.get("favColor")
    console.log(email)                                                          
    console.log(password)
    console.log(description)
    console.log(employmentStatus)
    console.log(dietaryRestrutions)
    console.log(favColor)
  }

  return (
    <section>
      <h1>Signup form</h1>
      <form action={signUp}>

        <label htmlFor="email">Email:</label>
        <input id="email" defaultValue="joe@schmoe.com" type="email" name="email" placeholder="joe@schmoe.com" />

        <label htmlFor="password">Password:</label>
        <input id="password" defaultValue="password123" type="password" name="password" />

        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" defaultValue="This is a description"></textarea>

     {/*
     01. Name= This helps us select the radio button defferently
     02. Value= This gives us each value for each radio button 
     03. defaultChecked= This helps the blue color stay on the full-time radio button. even if we refresh the page
     */}
    <fieldset>
      <legend>Employment Status</legend>
        <label>                                         
          <input type="radio" name="employmentStatus" value="unemployed" />
           unemployed                                 
        </label>

        <label>
          <input type="radio" name="employmentStatus" value="part-time" />
           part-time                                 
        </label>

        <label>
          <input type="radio" name="employmentStatus" defaultChecked={true} value="full-time" />
           full-time                                                     
        </label>
    </fieldset>

    <fieldset>
      <legend>Dietary restrutions:</legend>
        <label>                                         
          <input type="checkbox" name="dietaryRestrutions" value="Kosher" />
           Kosher                                
        </label>

        <label>
          <input type="checkbox" name="dietaryRestrutions" value="Vegan" />
           Vegan                                 
        </label>

        <label>
          <input type="checkbox" name="dietaryRestrutions" defaultChecked={true} value="Gulten-free" />
          Gluten-free                                                  
        </label>
    </fieldset>

     <label htmlFor="favColor">what is your favorite color?</label>
        <select id="favColor" name="favColor" defaultValue="" required>
          <option value="" disabled>-- Choose a color --</option>
          <option value="red">Red</option>
          <option value="yellow">Yellow</option>
          <option value="green">Green</option>
          <option value="orangr">Orange</option>
          <option value="blue">Blue</option>
          <option value="indigo">Indigo</option>
          <option value="violet">Violet</option>
        </select>
        <button>Submit</button>
      </form>
    </section>
 )
}

export default App;