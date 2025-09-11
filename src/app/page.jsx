import React from "react";
import Haeder from "../app/components/Haeder/page";
import Badey from "../app/components/Badey/page";
import Iptv from "./components/Iptv/page";
import MaxTV from "./components/Maxtv/page";
import IptvNbr from "./components/IptvNbr/page";

import Maxvi from "./components/Maxvi/page";
import Play from "./components/Play/page";


import Ara from "./components/Ara/page";
import Faq from "./components/Faq/page";
import From from "./components/From/page";
import Footer from "./components/Footer/page";
// import Webtrix from "./components/Webtrix/page";
export default function Home() {
  return (
   <main>
     <div>
     <Haeder />
     <Badey  />
     <Iptv />
     <MaxTV />
     <IptvNbr />

     <Maxvi />
     <Play />
     <Ara />
     <Faq  />
     <From  />
     <Footer />
     {/* <Webtrix /> */}
   </div>



     
   </main>



  );
}
