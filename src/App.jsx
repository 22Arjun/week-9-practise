import React, { useState } from 'react';

const App = () => {

  const [currentTab, setCurrentTab] = useState("feed");

  const clickFeed = () => {
    setCurrentTab("feed");
  }
  
const clickNotifications = () => {
    setCurrentTab("notifications");
  }

const clickMessages = () => {
    setCurrentTab("messages");
  }

const clickJobs = () => {
    setCurrentTab("jobs");
  }

  return (
  <div>
    
    <button onClick={clickFeed} style={{color: currentTab == "feed" ? 'red' : 'black'}}>Feed</button>
    <button onClick={clickNotifications} style={{color: currentTab == "notifications" ? 'red' : 'black'}}>Notifications</button>
    <button onClick={clickMessages} style={{color: currentTab == "messages" ? 'red' : 'black'}}>messages</button>
    <button onClick={clickJobs} style={{color: currentTab == "jobs" ? 'red' : 'black'}}>Jobs</button>

    

  </div>
)
}

export default App





