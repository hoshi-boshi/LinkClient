import { Package, Star, TrendingUp, Award } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const packages = [
  {
    id: 1,
    name: "Taster Package",
    description: "Try all five premium products",
    icon: Package,
    color: "bg-blue-100 text-blue-900",
    items: [
      "0.5 lb Otoro",
      "0.5 lb Chutoro",
      "1 lb Akami",
      "1 tray Uni",
      "0.5 lb Ikura"
    ],
    price: "$399",
    savings: "Save $50"
  },
  {
    id: 2,
    name: "Chef's Selection",
    description: "Perfect for sushi enthusiasts and small gatherings",
    icon: Star,
    color: "bg-amber-100 text-amber-900",
    featured: true,
    items: [
      "1 lb Otoro",
      "1 lb Chutoro",
      "2 lb Akami",
      "2 trays Uni",
      "1 lb Ikura"
    ],
    price: "$799",
    savings: "Save $120"
  },
  {
    id: 3,
    name: "Premium Selection",
    description: "For special events and celebrations",
    icon: TrendingUp,
    color: "bg-purple-100 text-purple-900",
    items: [
      "2 lb Otoro",
      "2 lb Chutoro",
      "3 lb Akami",
      "4 trays Uni",
      "2 lb Ikura"
    ],
    price: "$1,499",
    savings: "Save $250"
  },
  {
    id: 4,
    name: "Custom Package",
    description: "Build your own selection",
    icon: Award,
    color: "bg-teal-100 text-teal-900",
    items: [
      "Choose your products",
      "Choose your quantities",
      "Flexible pickup times"
    ],
    price: "Custom",
    savings: "Contact us"
  }
];

export function BulkPackages() {
  return (
    <section className="py-20 bg-white" id="packages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 text-blue-900">
            Curated Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pre-selected combinations of our premium products with special pricing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card 
                key={pkg.id} 
                className={`p-6 hover:shadow-lg transition-all duration-300 cursor-pointer relative ${
                  pkg.featured ? 'border-2 border-amber-500 shadow-md' : ''
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </div>
                )}
                <div className={`w-12 h-12 ${pkg.color} rounded-full flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl mb-2 text-gray-900">
                  {pkg.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {pkg.description}
                </p>
                <div className="mb-4">
                  <div className="text-3xl text-blue-900 mb-1">
                    {pkg.price}
                  </div>
                  <div className="text-sm text-green-600">
                    {pkg.savings}
                  </div>
                </div>
                <ul className="space-y-2 mb-6">
                  {pkg.items.map((item, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <span className="text-blue-900 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${
                    pkg.featured 
                      ? 'bg-amber-500 hover:bg-amber-600' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  } text-white`}
                >
                  {pkg.price === "Custom" ? "Contact Us" : "Order Package"}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}