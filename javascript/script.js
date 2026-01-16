let Services = [
    {
    service_name :"Nature view",
    price : "$2000",
    image : "Pictures/fantasy-anime-style-scene.jpg",
    description :"A beautiful view from the mointain",
    download :"Pictures/fantasy-anime-style-scene.jpg",
    modeladded : "Natureviewmodal"
    },
     {
    service_name :"Waterfall view",
    price : "$2000",
    image : "Pictures/warrior-contemplating-waterfall-serene-landscape.jpg",
    description :"A beautiful view from the mointain",
    download:  "Pictures/warrior-contemplating-waterfall-serene-landscape.jpg",
    modeladded : "montainviewmodal"
    },
     {
    service_name :"Moutain waterfall",
    price : "$2000",
    image : "Pictures/anime-waterfall-scene.jpg",
    description :"A beautiful view from the mointain",
    download : "Pictures/anime-waterfall-scene.jpg",
    modeladded: "animewaterfall"
    },
     {
    service_name :"Anime girl watching",
    price : "$2000",
    image : "Pictures/anime-girl-kimono-misty-lake.jpg",
    description :"A beautiful view from the mointain",
    download : "Pictures/anime-girl-kimono-misty-lake.jpg",
    modeladded: "animegirl"
    },
     {
    service_name :"Samurai",
    price : "$2000",
    image : "Pictures/full-shot-ninja-wearing-equipment.jpg",
    description :"A beautiful view from the mointain",
    download :"Pictures/full-shot-ninja-wearing-equipment.jpg",
    modeladded: "ninga"
    },
     {
    service_name :"Play with panda",
    price : "$2000",
    image : "Pictures/view-panda-bear-with-robotic-tech-parts.jpg",
    description :"A beautiful view from the mointain",
    download : "Pictures/view-panda-bear-with-robotic-tech-parts.jpg",
    modeladded:"panda"
    }
]

for(let z =0; z<Services.length; z++){
    document.getElementById("data").innerHTML +=
    `
     <div class="col-lg-4 col-md-6 col-sm-12">
     <div class="card" style="width: 18rem;">
       <img src="${Services[z].image}" class="card-img-top" alt="...">
       <div class="card-body">
         <h5 class="card-title">${Services[z].service_name}</h5>
         <p class="card-text">${Services[z].description}</p>
         <p class="card-text">${Services[z].price}</p>
         <div class="btn text-center ">
      <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#${Services[z].modeladded}">Read More</button>

        
        </div>
        <div class="btn text-center "><a href="${Services[z].download}" class="btn btn-info">download</a></div>
      </div>
    </div>
    `
}