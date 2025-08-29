(function getApi(){

    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if(this.readyState == 4 && this.status == 200){
            var result = this.responseText;
            var box = JSON.parse(result);
            var all = box.products;
            var myText = "";

            for(var i=0; i<all.length; i++){
                var cartoona = `
                    <div class="col-md-4 text-center mb-4">
                        <img src="${all[i].images[0]}" class="img-fluid" />
                        <h6>${all[i].title}</h6>
                        <h6>${all[i].category}</h6>
                        <h6>${all[i].price}</h6>
                    </div>
                `;
                myText = myText + cartoona;
            }
            document.querySelector(".test").innerHTML = myText;
        }
    }
    xhttp.open("get","https://dummyjson.com/products",true)
    xhttp.send()
})();
