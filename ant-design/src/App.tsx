import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react';

const BeneficiaryTable = lazy(()=> import("./pages/BeneficiaryTable/BeneficiaryTable"));
const AddBene = lazy(()=> import("./pages/AddBene/AddBene"));
const RejectBene = lazy(()=> import("./pages/RejectBene/RejectBene"));
const BeneficiaryDetails = lazy(()=> import('./pages/BeneficiaryDetails/BeneficiaryDetails'))
const Login = lazy(()=> import('./pages/Login/Login'))

function App() {

  return (
    <BrowserRouter>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Routes>
          <Route path='/' element={<BeneficiaryTable/>}/>
          <Route path='/addbene' element={<AddBene/>}/>
          <Route path='/rejectbene' element={<RejectBene/>}/>
          <Route path="/beneficiarydetails/:id" element={<BeneficiaryDetails/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
      </Suspense>
    </BrowserRouter>
   
  )
}

export default App
