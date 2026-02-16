import { useState } from "react";

function App(){
const [obtmarks,setObtMarks]=useState(0)
const [totalmarks,setTotaltmarks]=useState(0)
const [percentage ,setPercentage]=useState(0)


function Calculatepercentage(){
  e.preventDefault()
  setPercentage(obtmarks/totalmarks*100)
}
  return(
    <div>
      <h1>React Fisrt Project</h1>
<form onSubmit={Calculatepercentage}>
<center>
  <h3>Percentage Count</h3>
  <input type="text" name="obtmarks" id="obtmarks" placeholder="Enter your obtmarks"  onChange={(e)=> setObtMarks(e.target.value)}/>
      <br /><br /><br />
  <input type="text" name=" totalmarks" id="totalmarks" placeholder="Enter your totalmarks"  onChange={(e)=> setTotaltmarks(e.target.value)}/>
      <br/><br /><br />
       <h3>Your Percentage: {percentage}</h3>
  <button>Percentage</button>
  </center>
</form></div> 
 )}
export default App;