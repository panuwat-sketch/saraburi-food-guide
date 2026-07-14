import "./App.css";
import { useEffect, useState } from "react";

import { LOGIN_CONFIG } from "./config";
const users = [
  {
    username:"pondlord",
    password:"2007"
  }
];
import banner from "./assets/banner.jpg";
import restaurant1 from "./assets/restaurant1.jpg";
import restaurant2 from "./assets/restaurant2.jpg";
import restaurant3 from "./assets/restaurant3.jpg";
import restaurant4 from "./assets/restaurant4.jpg";
import profile from "./assets/profile.jpg";


function App() {


  /* =====================
      LOGIN SYSTEM
  ===================== */

  const [isLogin,setIsLogin] = useState(
  localStorage.getItem("login") === "true"
);
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const [attempts,setAttempts] = useState(0);

  const [lockUntil,setLockUntil] = useState(
    Number(localStorage.getItem("lockUntil")) || 0
  );

  const [timeLeft,setTimeLeft] = useState(
 lockUntil > Date.now()
 ?
 Math.ceil((lockUntil-Date.now())/1000)
 :
 0
);


  useEffect(()=>{

    const timer=setInterval(()=>{

      if(lockUntil > Date.now()){

        setTimeLeft(
          Math.ceil(
            (lockUntil-Date.now())/1000
          )
        );

      }else{

        setTimeLeft(0);

        localStorage.removeItem(
          "lockUntil"
        );

      }


    },1000);


    return ()=>clearInterval(timer);


  },[lockUntil]);

  const handleLogin = () => {

  console.log("Username:", username);
  console.log("Password:", password);
  console.log("Users:", users);


  if(lockUntil > Date.now()){

    alert(
      `ระบบล็อก กรุณารอ ${timeLeft} วินาที`
    );

    return;

  }


  const account = users.find(
    (item) =>
      item.username === username &&
      item.password === password
  );


  if(account){

    localStorage.setItem(
      "login",
      "true"
    );


    setIsLogin(true);


    alert(
      "เข้าสู่ระบบสำเร็จ"
    );


  }else{


    alert(
      "Username หรือ Password ไม่ถูกต้อง"
    );


  }

};

  /* =====================
       LOGIN PAGE
  ===================== */


  if(!isLogin){


    return (

      <div className="login-page">


        <div className="login-box">


          <div className="login-logo">
            🍜
          </div>


          <h1>
            Saraburi Food Guide
          </h1>


          <p>
            ระบบจัดการร้านอาหาร
          </p>



          <input

            type="text"

            placeholder="Username"

            value={username}

            onChange={
              e=>setUsername(e.target.value)
            }

          />



          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={
              e=>setPassword(e.target.value)
            }

          />



          <button

            onClick={handleLogin}

          >

          {
            lockUntil>Date.now()

            ?

            `ล็อก ${timeLeft}s`

            :

            "เข้าสู่ระบบ"

          }


          </button>


        </div>


      </div>

    );

  }


  /* =====================
      RESTAURANT DATA
  ===================== */

  const restaurants=[

    {

      name:"ครัวบ้านสวน",

      image:restaurant1,

      desc:
      "อาหารไทยรสชาติจัดจ้าน บรรยากาศธรรมชาติ",

      location:
      "82/3 เทศบาล 3 ซอย 6 อำเภอเมืองสระบุรี จังหวัดสระบุรี"

    },

    {

      name:"Wynn Cafe & Hill Club",

      image:restaurant3,

      desc:
      "ร้านกาแฟวิวภูเขา พร้อมขนมโฮมเมด",

      location:
      "ถนนองค์การบริหารส่วนจังหวัด หมู่ 6 ตำบลมวกเหล็ก อำเภอมวกเหล็ก จังหวัดสระบุรี 18180"

    },

    {

      name:"Steak House Saraburi",

      image:restaurant4,

      desc:
      "สเต๊กเนื้อนุ่ม และอาหารตะวันตก",

      location:
      "111 หมู่ 6 ถนนมิตรภาพ ตำบลมิตรภาพ อำเภอมวกเหล็ก จังหวัดสระบุรี 18180"

    }

  ];

return (

<>

{/* Navbar */}

<nav>

<div className="logo">

🍜 Saraburi Food Guide

</div>

<ul><button
onClick={()=>{

localStorage.removeItem("login");

setIsLogin(false);

}}
>
ออกจากระบบ
</button>

<li>
<a href="#home">
หน้าแรก
</a>
</li>


<li>
<a href="#restaurants">
ร้านอาหาร
</a>
</li>


<li>
<a href="#contact">
ติดต่อ
</a>
</li>

</ul>

</nav>

{/* Hero */}

<section

className="hero fade"

id="home"

>

<div>

<img

src={banner}

alt="banner"

className="banner"

/>

<h1>
ร้านอร่อยสระบุรี
</h1>

<p>

ยินดีต้อนรับสู่ Saraburi Food Guide
เว็บไซต์แนะนำร้านอาหารอร่อยในจังหวัดสระบุรี

</p>


<button

onClick={()=>{

document
.getElementById("restaurants")
.scrollIntoView(
{
behavior:"smooth"
}
)

}}

>

ดูร้านอาหาร

</button>


</div>


</section>


{/* Restaurants */}


<section

className="container"

id="restaurants"

>


<h2 className="section-title">

ร้านอาหาร
<span>
แนะนำ
</span>

</h2>

<div className="grid">

{

restaurants.map(item=>(


<div

className="card fade"

key={item.name}

>


<img

src={item.image}

alt={item.name}

/>


<div className="card-content">


<h2>
{item.name}
</h2>


<p>
{item.desc}
</p>


<p>

📍 {item.location}

</p>

<button>

ดูรายละเอียด

</button>


</div>


</div>


))


}


</div>


</section>

{/* Contact */}


<section id="contact">


<h2 className="section-title">

ติดต่อ
<span>
ผู้จัดทำ
</span>

</h2>

<div className="contact-card fade">


<img

src={profile}

alt="profile"

/>

<h2>
ภานุวัฒน์ ดาวกระจาย
</h2>

<p>
📧 panuwatdaograjay@google.com
</p>


<p>
📱 081-234-5678
</p>

</div>

</section>

<footer>


<h2>
Saraburi Food Guide
</h2>


<p>
Created with React.js ❤️
</p>


</footer>


</>

);


}


export default App;