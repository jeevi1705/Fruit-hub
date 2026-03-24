import { useState } from "react"
import { Link } from "react-router-dom"

const Loginacc = () => {
  const [reg, setreg] = useState({
    "num": "", "pass": "",
  })
  const [errormsg, seterror] = useState("")
  const [dat, setdat] = useState(false)

  const handlechange = (e) => {
    setreg({ ...reg, [e.target.name]: e.target.value })
  }

  const handlesubmit = () => {
    console.log(reg)
    if (reg.num == "" && reg.pass == "") {

      seterror("phoneno & password  is not valid")

    }
    else if (reg.pass=="") {

      seterror("password is not valid")

    }

    else if (reg.num =="") {

      seterror("phoneno is not valid")

    }
    else {

      setdat(true)

    }
  }

  return (
    <div id="log">
      <div id="lo">
        <div id="logo">
          <img src="logo2.jpeg" height="200px" />

        </div>
        <div id="sign">
          <h1>Sign in to your account</h1>

        </div>
        <div id="main">
          <div>{errormsg}</div>
          <div class="input-group input-group-lg" id="mobile">
            <span class="input-group-text" id="inputGroup-sizing-lg">+91</span>
            <input type="number" placeholder="Phone Number" name="num" value={reg.num} onChange={(e) => handlechange(e)} class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />

          </div>
          <br></br>

          <div class="input-group input-group-lg" id="pass">
            <input type="password" placeholder="password" name="pass" value={reg.pass} onChange={(e) => handlechange(e)} class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
          </div>

        </div>
        
          {dat ?<button id="logi"> <Link to="/" id="bu"><b>Login</b> </Link></button> : <button id="logi" onClick={(e) => handlesubmit(e)}> Login</button>}
        
        <p id="con">By continuing, I agree to FRESH2DAY's <br></br><a href="">terms & conditions </a>and <a href="">privacy notice</a></p>


      </div>
    </div>
  )
}

export default Loginacc