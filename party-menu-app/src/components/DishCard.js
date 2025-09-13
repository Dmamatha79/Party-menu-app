import React from "react";

export default function DishCard({
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients
}) {
  return (
    <div className="dish-card">
      <img src={dish.image} alt={dish.name} />
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <button onClick={() => onViewIngredients(dish)}>Ingredients</button>
      {isSelected ? (
        <button className="remove" onClick={() => onRemoveDish(dish.id)}>
          Remove
        </button>
      ) : (
        <button className="add" onClick={() => onAddDish(dish.id)}>
          Add
        </button>
      )}
    </div>
  );
}
