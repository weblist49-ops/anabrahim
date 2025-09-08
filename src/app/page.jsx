import React from "react";
import Haeder from "../app/components/Haeder/page";
import Badey from "../app/components/Badey/page";
import Iptv from "./components/Iptv/page";
import MaxTV from "./components/Maxtv/page";
import IptvNbr from "./components/IptvNbr/page";

import Maxvi from "./components/Maxvi/page";
import Play from "./components/Play/page";
export default function Home() {
  return (
   <main>
     <Haeder />
     <Badey  />
     <Iptv />
     <MaxTV />
     <IptvNbr />

     <Maxvi />
     <Play />
     
     


     
   </main>
  );
}
