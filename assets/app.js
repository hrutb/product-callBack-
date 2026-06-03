function fetchProductId(){ 
     setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
              let res = " fetch product id is successfull...!!"
              fetchProductById(); 
         } else{
             let err= 'fetch product id is failed...!! '
         }

     },500);   

}



function fetchProductById(){ 
     setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
              let res = " fetch product by id is successfull...!!"
              fetchProductDetails(); 
         } else{
             let err= 'fetch product by id is failed...!! '
         }

     },400);  

}



function fetchProductDetails(){ 
     setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
              let res = " fetch product details is successfull...!!"
              fetchProductReview(); 
         } else{
             let err= 'fetch product details is failed...!! '
         }

     },400);
}

function  fetchProductReview(){ 
     setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
              let res = " fetch product review is successfull...!!"
              swal.fire({ 
                  title : res,
                   icon:'success',
                   timer:2400
              })
         } else{
             let err= 'fetch product review is failed...!! ';
             swal.fire({ 
                  title : err,
                   icon:'error',
                   timer:2400
              })
         }

     },400);
}





fetchProductId()