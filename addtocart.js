const product = [
    {
        id: 0,
        image: 'PantsBlack.jpg',
        title: 'Pants Black',
        price: 60,
    },
    {
        id: 1,
        image: 'PantsGreen.jpg',
        title: 'Pants Green',
        price: 60,
    },
    {
        id: 2,
        image: 'SkirtBeige.jpg',
        title: 'Skirt Beige',
        price: 80,
    },
    {
        id: 3,
        image: 'SkirtGrey.jpg',
        title: 'Skirt Grey',
        price: 80,
    },
    {
        id: 4,
        image: 'ShoesBoots.jpg',
        title: 'Black Boots',
        price: 120,
    },
    {
        id: 5,
        image: 'SneakersBrown.jpg',
        title: 'Shoes Sneakers Brown',
        price: 120,
    },
    {
        id: 6,
        image: 'SneakersGrey.jpg',
        title: 'Shoes Sneakers Grey',
        price: 120,
    },
    {
        id: 7,
        image: 'HoodieZipper.jpg',
        title: 'Top Hoodie Zipper',
        price: 85,
    }, 
    {
        id: 8,
        image: 'TopHoodie.jpg',
        title: 'Top Hoodie',
        price: 85,
    },
    {
        id: 9,
        image: 'TopSweater.jpg',
        title: 'Top Sweater',
        price: 85,
    }
];
const categories = [...new Set(product.map((item)=>
    {return item}))]
    let i=0;
document.getElementById('root').innerHTML = categories.map((item)=>
{
    var {image, title, price} = item;
    return(
        `<div class='box'>
            <div class='img-box'>
                <img class='images' src=${image}></img>
            </div>
        <div class='bottom'>
        <p>${title}</p>
        <h2>RM ${price}.00</h2>`+
        "<button onclick='addtocart("+(i++)+")'>Add to cart</button>"+
        `</div>
        </div>`
    )
}).join('')

var cart =[];

function addtocart(a){
    cart.push({...categories[a]});
    displaycart();
}
function delElement(a){
    cart.splice(a, 1);
    displaycart();
}
function displaycart(a){
    let j = 0, total=0;
    document.getElementById("count").innerHTML=cart.length;
    if(cart.lenght==0){
        document.getElementById('cartItem').innerHTML = "Your cart is empty";
        document.getElementById("total").innerHTML = "RM "+0+".00";
    }
    else{
        document.getElementById("cartItem").innerHTML = cart.map((items)=>
        {
            var {image, title, price} = items;
            total=total+price;
            document.getElementById("total").innerHTML = "RM "+total+".00";
            return(
                `<div class='cart-item'>
                <div class='row-img'>
                    <img class='rowing' src=${image}>
                </div>
                <p style='font-size:15px;'>${title}</p>
                <h2 style='font-size: 15px;'>RM ${price}.00</h2>`+
                "<i class='fa-solid fa-trash' onclick='delElement("+ (j++) +")'></i></div>"
            );
        }).join('');
    }
}