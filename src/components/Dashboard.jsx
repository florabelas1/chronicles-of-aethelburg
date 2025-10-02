import React from 'react';

export const Dashboard = ({ cogs, radiantPoints }) => { // <-- Add radiantPoints here
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Currency: {cogs} Cogs</p>
      <p>Radiant Points: {radiantPoints} RP</p> {/* <-- And display it here */}
    </div>
  );
};