import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
    { img: 'https://i.pinimg.com/736x/08/2b/e4/082be4b132b06017a65c5e666150c8e4.jpg' ,
      intro: '',
      tag: 'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/aa/93/80/aa93809f66902c8f53f47400f23f4992.jpg',
      intro:'',
      tag:'Aubergine'

    },
    { img:'https://i.pinimg.com/736x/6e/d3/27/6ed32774f61b88c8816fbf6d690d3b2b.jpg' ,
      intro: '',
      tag:'Underserved' 
    },
    { img:'https://i.pinimg.com/736x/a5/9d/f0/a59df036662686f669e4016412fe0444.jpg' ,
      intro: '',
      tag: 'Underbanked'
    },
    {
      img:'https://i.pinimg.com/736x/4b/f0/79/4bf079d3271a82e2a53e9ca38ee4251f.jpg',
      intro:'',
      tag:'Determined'
    }
  ]

  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App
