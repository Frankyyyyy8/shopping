/* Asynchronous function: Callback vs Async vs Promise

    define                 call
    callback              function
    async/await           then/catch & async/await
    promise               then/catch & async/await
*/



// async function division(a, b) {
//     if(b === 0) {
//         throw new Error("Not divided by zero", null)
//     } else {
//         return a % b;
       
//     }
   
//  }

async function division(a, b) {
    if(b === 0) {
        throw new Error("Not devided by zero");
    } else {
        return a % b
    }
}

async function run() {

    let result = await division(10, 3);
    console.log("result one:", result);

    result = await division(10, 4);
    console.log("result two:", result);
    
    result = await division(20, 7);
    console.log("result three:", result);
}
run();




















 //  division(10, 3).then(data => {
//     console.log("Result:", data);
//     console.log("....");

//     division(10, 4).then(data => {
//         console.log("Result:", data);
//         console.log("....");

//         division(20, 7).then(data => {
//             console.log("Result:", data);
//             console.log("....");
//          }).catch(err => {
//             console.log("Error division:", err);
//          });
//      }).catch(err => {
//         console.log("Error division:", err);
//      });
//  }).catch(err => {
//     console.log("Error division:", err);
//  });
 








//  const result = division(10, 3, function(err, data){
// if(err) console.log("ERROR:", err, data);
// else{
//     setInterval(function() {
            
//         console.log("RESULT:", data)
//         console.log("...")
//     }, 2000);
    
// }
//  });
 
 