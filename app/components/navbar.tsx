import React from 'react'
import Link from 'next/link';
function Navbar () {
  return (
   
      <nav style={{background: ''}}>
          <h1>Random App</h1>
          {/* Link ke andar href attribute mai tumhe us page ka path dena hoga jaha tumhe navigate karna hai.
          {/*Link component browser side navigation provide karta hai jisse page reload nahi hota aur page fast load hota hai. */}
          <Link href='/'>HOME PAGE</Link><br/> {/*Humne yaha LINK component ka use kiya hai jo hume Home page directly jane ke kaam aa raha hai.Humne yaha home page ka path diya hai jisse hum home page par navigate kar pa rahe hai. */}
          <Link href='/about'>ABOUT PAGE </Link><br/>{/*Humne yaha LINK component ka use kiya hai jo hume About page directly jane ke kaam aa raha hai. humne yaha about page ka path diya hai jisse hum about page par navigate kar pa rahe hai. */}
          <Link href='/about/info'>INFO PAGE</Link><br/>{/*Humne yaha LINK component ka use kiya hai jo hume Info page directly jane ke kaam aa raha hai. humne yaha info page ka path diya hai jisse hum info page par navigate kar pa rahe hai. */}
        </nav>
    
  )
}

export default Navbar

// Abb hum iss nav bar ko layout.tsx file me import karenge aur use karenge taki yeh nav bar app folder ke sare pages me dikhai de.