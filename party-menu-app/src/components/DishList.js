import React from "react";
import DishCard from "./DishCard";

export default function DishList({
  dishes,
  selectedDishes,
  onAddDish,
  onRemoveDish,
  onViewIngredients
}) {
  if (dishes.length === 0) return <p>No dishes found.</p>;

  return (
    <div className="dish-list">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}
