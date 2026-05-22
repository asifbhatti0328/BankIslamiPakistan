import React, { useState, useContext, useEffect } from 'react'
import axios from 'axios'
import { ShopContext } from '../context/shopContext'
import Message from '../pages/Message'


const Progress = () => {
  const { token, backend_Url, } = useContext(ShopContext);
  const [stateValue, setStateValue] = useState('running');
  const [activeTab, setActiveTab] = useState('running');
  const [investmentRecords, setInvestmentRecords] = useState([]);
  const [msg, setMsg] = useState(null);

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
        const token = localStorage.getItem('token');
        const response = await axios.post(backend_Url + '/user/invest-records', { userId, stateValue }, { headers: { token } });
        const records = response.data.investmentsData;
        setInvestmentRecords(records.reverse());
      } catch (error) {
        console.log(error)
      }

    }

    loadInvestmentRecords();
  }, [userId, stateValue]);




  const completed = async (item) => {
    const investmentId = item._id;
    const investPlusProfit = item.investPlusProfit;
    const userId = item.userId;
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(backend_Url + '/user/invest-completed', { investmentId, userId, investPlusProfit }, { headers: { token } });
      console.log(response.data);
      if (response.data.success) {
        setStateValue('claimed');
        setMsg(response.data.message);
        setTimeout(() => setMsg(null), 5000);
        return;
      }
    } catch (error) {
      console.log(error)
    }

  }



  return (
    <div className='pt-[55px] mb-[100px'>
      {
        msg ? <Message msg={msg} /> : null
      }

      <div className='fixed bg-white pb-2 z-8 flex justify-evenly flex-row items-center h-[40px] w-full'>
        <h1 onClick={() => handleTabClick('running')} className={`text-1xl tab font-bold ${activeTab === 'running' ? 'active' : ""}`}>In Progress</h1>
        <h1 onClick={() => handleTabClick('completed')} className={`text-1xl tab font-bold ${activeTab === 'completed' ? 'active' : ""}`}>Completed</h1>
        <h1 onClick={() => handleTabClick('claimed')} className={`text-1xl tab font-bold ${activeTab === 'claimed' ? 'active' : ""}`}>Claimed</h1>
      </div>

      {
        investmentRecords &&
        <div>
          {investmentRecords.map((item, index) => (

            <div className='p-4 mt-[5rem] ml-2 mr-2 mb-[5rem] shadow-lg bg-white border border-[1px solid black] rounded' key={index}>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Company name:</h1>
                <h1 className='font-bold text-yellow-500'>{item.title}</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Total Profit %:</h1>
                <h1 className='font-bold text-yellow-500'>{item.returnRate}%</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Total Profit Amount:</h1>
                <h1 className='font-bold text-yellow-500'>PKR {item.totalProfitAmount.toLocaleString()}</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Invest + Profit:</h1>
                <h1 className='font-bold text-yellow-500'>PKR {item.investPlusProfit.toLocaleString()}</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Invested Amount:</h1>
                <h1 className='font-bold text-yellow-500'>PKR {item.investmentAmount.toLocaleString()}</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Time Period:</h1>
                <h1 className='font-bold text-yellow-500'>{item.duraction} days</h1>
              </div>

              <div className='flex flex-row items-center justify-between p-2'>
                <h1 className='font-bold'>Progress:</h1>
                <h1 className='font-bold text-yellow-500'>{item.progress} %</h1>
              </div>

              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Starting Date:</h1>
                <h1 className='font-bold text-yellow-500'>{new Date(item.startingDate).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).replace(/\//g, '-')}</h1>
              </div>


              <div className='flex flex-row justify-between p-2'>
                <h1 className='font-bold'>Ending Date:</h1>
                <h1 className='font-bold text-yellow-500'>{new Date(item.endingDate).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).replace(/\//g, '-')}</h1>
              </div>


              {
                item.status === 'completed' ?
                  <div onClick={() => item.status === 'completed' && completed(item)} className='flex flex-row justify-between p-2'>
                    <h1 className='font-bold text-2xl'>Status:</h1>
                    <h1 className={`${item.status === 'completed' ? 'text-white bg-yellow-500' : 'text-yellow-500'} cursor-pointer font-bold rounded border border-[2px solid black] p-2`} >
                      {item.status}
                    </h1>
                  </div> :

                  <div className='flex flex-row justify-between p-2'>
                    <h1 className='font-bold text-2xl'>Status:</h1>
                    <h1 className={`${item.status === 'completed' ? 'text-white bg-yellow-500' : 'text-yellow-500'} cursor-pointer font-bold rounded border border-[2px solid black] p-2`} >
                      {item.status}
                    </h1>
                  </div>


              }


            </div>
          ))}
        </div>
      }


      <div className='text-center'>
        {investmentRecords.length ?
          <h1 className='text-1xl font-bold'>NO MORE DATA</h1> :
          <h1 className='text-1xl mt-[50%] font-bold'>DATA NOT FOUND</h1>
        }
      </div>


    </div>

  )
}

export default Progress