/* Asynchronous function: Callback vs Async vs Promise

    define                 call
    callback              function
    async/await           then/catch  
    promise               then/catch

*/



// async function division(a, b) {
//     if(b === 0) {
//         throw new Error("Not divided by zero", null)
//     } else {
//         return a % b;
       
//     }
   
//  }

function division(a, b) {
    return new Promise((resolve, reject) => {
        if(b === 0) {
            reject("Not divided by zero");
        } else {
            setInterval(function() {
                resolve(a % b);
            }, 5000);
        }
    })
 }


 division(10, 3).then(data => {
    console.log("Result:", data);
    console.log("....");

    division(10, 4).then(data => {
        console.log("Result:", data);
        console.log("....");

        division(20, 7).then(data => {
            console.log("Result:", data);
            console.log("....");
         }).catch(err => {
            console.log("Error division:", err);
         });
     }).catch(err => {
        console.log("Error division:", err);
     });
 }).catch(err => {
    console.log("Error division:", err);
 });
 








//  const result = division(10, 3, function(err, data){
// if(err) console.log("ERROR:", err, data);
// else{
//     setInterval(function() {
            
//         console.log("RESULT:", data)
//         console.log("...")
//     }, 2000);
    
// }
//  });
 
 