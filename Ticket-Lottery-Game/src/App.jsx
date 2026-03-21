import './App.css'

import Lottery from './Lottery'
import Ticket from './Ticket'
import {sum} from './helper'

function App() {

  let winCondition = (ticket)=> {
    return ticket.every((num) => num === ticket[0]);
  }

  return (
    <>
   
      <Lottery n={3} winCondition={winCondition} />
      {/* <Ticket ticket={[0, 1, 2]} />
      <Ticket ticket={[5, 6, 2]} /> */}
      
    </>
  )
}

export default App
