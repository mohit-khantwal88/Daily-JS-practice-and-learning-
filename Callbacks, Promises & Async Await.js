// function getData(dataId, getNextdata){
//     setTimeout(()=>{
//         console.log("data",dataId);
//         if (getNextData){
//             getNextData();
//         }
//     }, 2000);
// }

// getData (1 , ()=>{
//     getData(2, ()=>{
//         getData(3);
//     });
// });


// const orderStatus = new Promise ((resolve,reject )=>{
// resolve("order confirmed")
// });
// orderStatus.then((result)=>{
//     console.log(result);
// })


// console.log("one");
// console.log("two");

// setTimeout(()=>{
//     console.log("three");
// },4000);


// let promise = new Promise((resolve, reject)=>{
//      console.log("Promise is pending");
//     reject("Promise rejected");  
// })

const verifyRollNumber = (rollNo) => {
  return new Promise((resolve, reject) => {
    if (rollNo > 0) {
      resolve(`Student verified with Roll No: ${rollNo}`);
    } else {
      reject("Invalid Roll Number! Must be greater than 0.");
    }
  });
};

verifyRollNumber(101).then((result) => {
  console.log(result);
}).catch((error) => {
  console.error(error);
});




const getStudentInfo = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Mohit", rollNo: 101, branch: "BCA" });
    }, 2000);
  });
};
let displayStudent = async ()=>{
   try {
        const student = await getStudentInfo();
        console.log(`Student ${student.name} with roll no ${student.rollNo} is in ${student.branch} `);
    } catch (error) {
        console.error(error);
    }
    
}

displayStudent();