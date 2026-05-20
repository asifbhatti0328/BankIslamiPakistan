import React, { useState, useContext, useEffect } from 'react'
import axios from 'axios'
import { ShopContext } from '../context/shopContext'

const Progress = () => {
  const { token, backend_Url, } = useContext(ShopContext);
  const [stateValue, setStateValue] = useState('In Progress');
  const [activeTab, setActiveTab] = useState('In Progress');
  const [investmentRecords, setInvestmentRecords] = useState([]);

  const savedUserData = localStorage.getItem('userData');
  const userdata = (JSON.parse(savedUserData));
  const userId = userdata._id;


  const handleTabClick = async (value) => {
    setStateValue(value);
    setActiveTab(value);
  }


  useEffect(() => {

  const loadInvestmentRecords = async () => {
      try {
     const token= localStorage.getItem('token');
      const response = await axios.post(backend_Url + '/user/invest-records', { userId, stateValue }, { headers: { token } });
        const records = response.data.investmentsData;
        setInvestmentRecords(records);
    } catch (error) {
      console.log(error)
    }

  }

  loadInvestmentRecords();
  },[userId,stateValue]);



console.log(investmentRecords);

  return (
    <div className='pt-[70px]'>
      <div className='flex justify-evenly flex-row items-center h-[40px] w-full'>
        <h1 onClick={() => handleTabClick('In Progress')} className={`text-1xl tab font-bold ${activeTab === 'In Progress' ? 'active' : ""}`}>In Progress</h1>
        <h1 onClick={() => handleTabClick('Complete')} className={`text-1xl tab font-bold ${activeTab === 'Complete' ? 'active' : ""}`}>Complete</h1>
        <h1 onClick={() => handleTabClick('Claimed')} className={`text-1xl tab font-bold ${activeTab === 'Claimed' ? 'active' : ""}`}>Claimed</h1>
      </div>

      
    </div>

  )
}

export default Progress
