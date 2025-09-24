import { use, useState } from 'react'
import './App.css'
import Counterbox from './components/Counterbox'
import Navbar from './components/Navbar'
import ToggleBtn from './components/ToggleBtn'
import Card from './components/Card'
import Container from './components/Container'

const fetchingPromise = async () => {
  const res = await fetch("/data.json")
  return res.json()
}

const promiseData = fetchingPromise()

function App() {
  const [toggle, setToggle] = useState('All')
  const userData = use(promiseData)
  const [status, setStatus] = useState(userData)

  const filteredData = toggle == "All" ? userData : userData.filter(data => data.status == toggle);
  
  return (
    <>
    <Navbar></Navbar>
    <Counterbox userData={userData}></Counterbox>
    <ToggleBtn toggle={toggle} setToggle={setToggle}></ToggleBtn>



    {/* Card */}

    <Container>
      {filteredData.length == 0 ?  <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500 text-shadow-2xs">
            No Data
          </h2>
          :
      <div className='grid grid-cols-3 gap-4 px-8'>
        {
          filteredData.map(data => <Card key={data.ticketId} status={status} setStatus={setStatus} data={data}></Card>)
        }
    </div>}
    </Container>

    
    </>
  )
}

export default App
