import { Fish, Shell, Waves, ChefHat } from "lucide-react";
import { Card } from "./ui/card";

const categories = [
  {
    id: 1,
    name: "Fresh Fish",
    description: "Premium cuts from sustainable fisheries",
    icon: Fish,
    color: "bg-blue-100 text-blue-900"
  },
  {
    id: 2,
    name: "Shellfish",
    description: "Lobster, crab, and premium shellfish",
    icon: Shell,
    color: "bg-amber-100 text-amber-900"
  },
  {
    id: 3,
    name: "Sushi Grade",
    description: "Restaurant-quality sushi and sashimi",
    icon: Waves,
    color: "bg-teal-100 text-teal-900"
  },
  {
    id: 4,
    name: "Prepared Meals",
    description: "Chef-crafted ready-to-cook options",
    icon: ChefHat,
    color: "bg-purple-100 text-purple-900"
  }
];

export function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 text-blue-900">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our curated selection of premium seafood
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="p-8 text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl mb-2 text-gray-900">
                  {category.name}
                </h3>
                <p className="text-gray-600">
                  {category.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
