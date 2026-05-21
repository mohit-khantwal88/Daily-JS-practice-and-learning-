function calculateTotal(price,deliveryCharge){
     return price + deliveryCharge;
}

const applyDiscount = (totalbill)=> totalbill * 0.9;

 const calculateresult = calculateTotal(500,50);
 
  const finalbill = applyDiscount(calculateresult); 

  console.log(finalbill);

