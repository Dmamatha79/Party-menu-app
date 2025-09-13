import React, { useState } from "react";
import "./App.css";
import { dishes } from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [modalDish, setModalDish] = useState(null);

  const filteredDishes = dishes.filter(
    (dish) =>
      dish.mealType === selectedCategory &&
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!vegOnly || dish.type === "VEG")
  );

  const addDish = (id) => setSelectedDishes([...selectedDishes, id]);
  const removeDish = (id) =>
    setSelectedDishes(selectedDishes.filter((dishId) => dishId !== id));

  return (
    <div className="app-container">
      <h1>Party Menu Selection</h1>
      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />
      <DishList
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onAddDish={addDish}
        onRemoveDish={removeDish}
        onViewIngredients={setModalDish}
      />

      <h3>Selected Dishes: {selectedDishes.length}</h3>

      <IngredientModal dish={modalDish} onClose={() => setModalDish(null)} />
    </div>
  );
}

export default App;
