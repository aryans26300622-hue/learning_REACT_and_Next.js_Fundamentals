import React from 'react'

function app() {
  return (
    <main>
        <h1>This is Our main page in next file , that can be accessed by writing / in the address bar.</h1>
    </main>
  )
}

export default app
//So this is next.js a framework that is built over the react.
//Next.js is a framework that allows you to build server-side rendered React applications with ease. It provides features like routing, API routes, and static site generation out of the box.
//Fist we will learn how to route and navigat in a next.js application.
//In next.js, routing is based on the file system. Each file in the pages directory corresponds to a route in your application. For example, if you create a file called about.tsx in the pages directory, it will be accessible at the /about route.
//now to create a new page which is seprate from our app folder in a nested folder structure, we can create a new folder called "about" inside the pages directory and then create an page.tsx file inside that folder. This will make the about page accessible at the /about route.
//To navigate between pages in a Next.js application after the server is run, we are going to simply type in the address bar of the browser the route we want to navigate to.
// For example, if we want to navigate to the about page, we can simply type in the address bar http://localhost:3000/about and hit enter. This will take us to the about page.