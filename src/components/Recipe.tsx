import { BABox, BAPera } from "basuite";

export default function Recipe(props: any) {
  const { recipe } = props;

  return (
    <BABox className="w-[350px] shadow-lg rounded-2xl overflow-hidden m-2">
      {/* Image */}
      <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover" />

      {/* Details */}
      <BABox className="p-4 flex flex-col gap-1">
        <BAPera className="text-lg font-semibold line-clamp-1">{recipe.name}</BAPera>

        <BAPera className="text-sm text-gray-500 line-clamp-1">Cuisine: {recipe.cuisine}</BAPera>

        <BAPera className="text-sm text-gray-500 line-clamp-1">
          Calories: {recipe.caloriesPerServing}
        </BAPera>
        <BAPera className="text-sm text-gray-500 line-clamp-1">Meal Type: {recipe.mealType}</BAPera>

       <BABox className="mt-2">
      <BAPera className="font-bold">Instructions:</BAPera>
      <ul >
        {recipe.instructions.map((step: string, index: number) => (
          <li key={index}>
            <BAPera className="text-sm text-black">{step}</BAPera>
          </li>
        ))}
      </ul>
    </BABox>

      </BABox>
    </BABox>
  );
}
