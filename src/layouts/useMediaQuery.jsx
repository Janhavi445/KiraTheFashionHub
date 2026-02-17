import React, { useEffect, useState } from 'react'

function useMediaQuery(query) {
 const[matches , setMatches]=useState(
    window.matchMedia(query).matches //window.matchMedia(query) check screen size
 
 );

 useEffect(()=>{
   const media= window.matchMedia(query);
   const listener =() => setMatches(media.matches);  // listner watch screen size change 

   media.addEventListener("change",listener);
   return () => media.removeEventListener("change",listener);
 },[query]);

 return matches;
}
// return(
//     <>
//     {isMobile ? <MobileCard /> : <DesktopTable />}
//     </>
// )
export default useMediaQuery



