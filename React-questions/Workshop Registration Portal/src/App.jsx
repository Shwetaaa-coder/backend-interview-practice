import { useState } from 'react'
import WorkshopList from './components/WorkshopList'
import WorkshopDetails from './components/WorkshopDetails';

import './App.css'
import RegistrationForm from './components/RegistrationForm';


function App() {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
   console.log("Selected workshop:", selectedWorkshop);

  return (
    <>
     <h1>Workshop Registration Portal</h1>
      <WorkshopList  onSelectWorkshop={setSelectedWorkshop}/>
    {selectedWorkshop &&
    
     <WorkshopDetails selectedWorkshop={selectedWorkshop} />
    }
      <RegistrationForm />
    </>
  )
}

export default App
