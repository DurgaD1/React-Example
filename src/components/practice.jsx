//component1.jsx

// import React from "react";
// import ComponentOneChild from "./c1child.jsx";
// function ComponentOne() {
//     return(
//       <div>
//       <h1>Component One</h1>
//       <ComponentOneChild />
//       </div>
//     )
// }
// export default ComponentOne;


//component2.jsx

// import React from "react";
// import ComponentOneChild from "./c1child";
// import ComponentTwoChild from "./c2child";
// function ComponentTwo() {
//     return(
//          <div>
//         <h1>Component Two</h1>
//         <ComponentOneChild />
//         <ComponentTwoChild />
//         </div>
        
//     )
// }
// export default ComponentTwo;

//c2child.jsx

import React from "react";
function ComponentTwoChild() {
    return(
         <div>
        <h2>Component Two Child</h2>
        </div>
    )
}
export default ComponentTwoChild;