import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <div>
        <Child name="Nikitha"
        email="nikitha@gmail.com"
        mobile={9344544385}
        mark={[99,97,98,96,95]}
        dept={{
            PL:"Javascript",
            Stack:"MERN"
        }}
        isActive={true}
        />
        <Child name="uma"
         email="uma@gmail.com"
         mobile={6369608314}
         mark={[99,98,97,96,95]}
          dept={{
            PL:"Javascript",
            Stack:"MERN"
        }}
         isActive={false}
        />
    </div>
  )
}

export default Parent
