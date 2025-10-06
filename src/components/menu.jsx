import React from "react";
function Menu() {
    return(
        <section>
        <h2>Our Menu</h2>
        {/*list atleast 3 dishes with name and descripton(placeholder text is fine)*/}
        <ul>
            <li>
                <h3>Spaghetti Carbonara</h3>
                <p>A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper. Creamy and delicious!</p> 
            </li>
            <li>
                <h3>Chicken Tikka Masala</h3>
                <p>Grilled chicken pieces simmered in a rich and creamy tomato-based sauce, infused with aromatic spices. A flavorful delight!</p>
            </li>
            <li>
                <h3>Vegetable Stir-Fry</h3> 
                <p>A colorful medley of fresh vegetables stir-fried with garlic, ginger, and soy sauce. A healthy and tasty option!</p>
            </li>
        </ul>
        </section>
    );
}
export default Menu;


        