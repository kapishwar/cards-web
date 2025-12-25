let info=document.getElementById("info");

let result1 =``;
let result=arr.forEach(eve => {
    result1 +=`
               
                  <div class="col-md-4 mt-5">
            <div class="card h-100 shadow-lg">
                <div class="card-header">
                   <img src="${eve.image}">   
                </div>
                <div class="card-body text-center">
                   <h6>${eve.title.slice(0,30)}....</h6>
                   <h5> $${eve.price} </h5><h4>60%Off</h4>
                   <p>${eve.category}</p>
                   <small>⭐${eve.rating.rate}|${eve.rating.count}Reviews</small>
                    </div>
                    
                   <button class="button  btn-block btn-danger  mb-3">Add To Cart</button>
                    <button class="button  btn-success btn-block  mb-3">Buy Now</button>
                </div>
            </div>

        </div>
    
    `

})


info.innerHTML=result1;