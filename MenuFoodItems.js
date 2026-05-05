import img1 from "../../Assets/pizza.jpg";
import img2 from "../../Assets/burger.jpg";
import img3 from "../../Assets/chicken-biryani.jpg";
import img4 from "../../Assets/veg-biryani.jpg";
import img5 from "../../Assets/manchuria.jpg";
import img6 from "../../Assets/noodles.jpg";
import img7 from "../../Assets/meals.jpg";
import img8 from "../../Assets/paneer.jpg";
import img9 from "../../Assets/idly.jpg";
import img10 from "../../Assets/dosa.jpg";
// import img11 from "../../Assets/wada.jpg";
import img12 from "../../Assets/samosa.jpg";
import img13 from "../../Assets/tea.jpg";
import img14 from "../../Assets/mango-juice.jpg";
import img15 from "../../Assets/lassi.jpg";
import img16 from "../../Assets/biscuit.jpg";

export const MenuFoodItems = [
  // Tiffins
  {
    id: 1,
    image: img9,
    foodName: "idly",
    category: "Tiffins",
    price: 50,
    paragraph:
      "Soft and fluffy steamed rice cakes served with sambar and chutney.",
  },
  {
    id: 2,
    image: img10,
    foodName: "dosa",
    category: "Tiffins",
    price: 80,
    paragraph:
      "A crispy South Indian crepe made from fermented rice and lentil batter.",
  },
  // { id: 3, image: img11,     foodName: "wada", category: "Tiffins", price: 60, paragraph: "Deep-fried savory donuts made from spiced urad dal batter, served with chutney." },
  {
    id: 4,
    image: img12,
    foodName: "samosa",
    category: "Snacks",
    price: 40,
    paragraph:
      "Crispy triangular pastries filled with spicy potato and peas mixture.",
  },

  // Veg Dishes
  {
    id: 5,
    image: img4,
    foodName: "veg-biryani",
    category: "Veg",
    price: 150,
    paragraph:
      "A delicious medley of basmati rice and fresh vegetables, infused with rich Indian spices.",
  },
  {
    id: 6,
    image: img7,
    foodName: "meals",
    category: "Veg",
    price: 180,
    paragraph:
      "A wholesome Indian platter with rice, dal, curry, curd, and pickles.",
  },
  {
    id: 7,
    image: img8,
    foodName: "paneer",
    category: "Veg",
    price: 120,
    paragraph:
      "A rich and creamy curry made with soft paneer cubes simmered in flavorful tomato gravy.",
  },

  // Non-Veg Dishes
  {
    id: 8,
    image: img3,
    foodName: "chicken-biryani",
    category: "Non-Veg",
    price: 250,
    paragraph:
      "A flavorful rice dish cooked with tender chicken, aromatic spices, and fragrant basmati rice.",
  },
  {
    id: 9,
    image: img5,
    foodName: "manchuria",
    category: "Non-Veg",
    price: 100,
    paragraph:
      "Crispy, deep-fried chicken balls tossed in a spicy Indo-Chinese sauce.",
  },
  {
    id: 10,
    image: img6,
    foodName: "noodles",
    category: "Non-Veg",
    price: 90,
    paragraph:
      "Stir-fried noodles loaded with fresh veggies, soy sauce, and tender chicken pieces.",
  },

  // Fast Food
  {
    id: 11,
    image: img1,
    foodName: "pizza",
    category: "Fast-Food",
    price: 250,
    paragraph:
      "A delicious, cheesy delight with a crispy crust and flavorful toppings.",
  },
  {
    id: 12,
    image: img2,
    foodName: "burger",
    category: "Fast-Food",
    price: 100,
    paragraph:
      "A juicy patty layered with lettuce, tomatoes, cheese, and a tangy sauce.",
  },

  // Snacks
  {
    id: 13,
    image: img16,
    foodName: "biscuit",
    category: "Snacks",
    price: 30,
    paragraph: "Crunchy and sweet biscuits, perfect with tea or coffee.",
  },

  // Drinks
  {
    id: 14,
    image: img13,
    foodName: "tea",
    category: "Drinks",
    price: 20,
    paragraph:
      "Hot and refreshing Indian tea made with milk, sugar, and aromatic spices.",
  },
  {
    id: 15,
    image: img14,
    foodName: "mango juice",
    category: "Drinks",
    price: 50,
    paragraph: "A chilled, sweet mango juice made from ripe mangoes.",
  },
  {
    id: 16,
    image: img15,
    foodName: "lassi",
    category: "Drinks",
    price: 60,
    paragraph:
      "A creamy yogurt-based drink, sweetened and flavored with cardamom.",
  },
];
