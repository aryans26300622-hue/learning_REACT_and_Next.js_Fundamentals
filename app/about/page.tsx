import React from 'react'

function about() {
  return (
    <main>
        <h1>This is Our main page in next file , that can be accessed by eriting /about in the address bar.</h1>
    </main>
  )
}

export default about

//So here we have create another page which is seprate from our app folder in a nested folder structure. 
//We can create a new folder called "about" inside the pages directory and then create an page.tsx file inside that folder. 
//This will make the 'about' page accessible at the /about route.
//Now to navigate between pages in a Next.js application after the server is run, we are going to simply type in the address bar of the browser the route we want to navigate to.
// For example, if we want to navigate to the about page, we can simply type in the address bar http://localhost:3000/about and hit enter. This will take us to the about page.