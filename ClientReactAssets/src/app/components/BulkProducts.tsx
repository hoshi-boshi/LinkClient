import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Star, ShoppingCart, Minus, Plus } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Otoro (Fatty Tuna Belly)",
    description: "The most luxurious cut from bluefin tuna belly, incredibly rich and buttery",
    price: "$189.99",
    unit: "per lb",
    minOrder: "1 lb",
    image: "https://images.unsplash.com/photo-1638866381709-071747b518c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwc2FzaGltaXxlbnwxfHx8fDE3NjU2MTk0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0
  },
  {
    id: 2,
    name: "Chutoro (Medium Fatty Tuna)",
    description: "Perfect balance of fat and lean meat from tuna belly, prized by sushi chefs",
    price: "$129.99",
    unit: "per lb",
    minOrder: "1 lb",
    image: "https://images.unsplash.com/photo-1583953595980-e58272121563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwc3RlYWt8ZW58MXx8fHwxNzY1NjE5MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0
  },
  {
    id: 3,
    name: "Akami (Lean Tuna)",
    description: "Deep red lean tuna meat with clean, pure flavor, essential for any sushi menu",
    price: "$79.99",
    unit: "per lb",
    minOrder: "1 lb",
    image: "https://images.unsplash.com/photo-1610294394708-7053ca773103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbG1vbiUyMGZpbGxldHxlbnwxfHx8fDE3NjU2MTkwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9
  },
  {
    id: 4,
    name: "Uni (Sea Urchin)",
    description: "Premium grade sea urchin roe, creamy and sweet with ocean brininess",
    price: "$159.99",
    unit: "per tray (250g)",
    minOrder: "1 tray",
    image: "https://images.unsplash.com/photo-1541350013829-75d00d6c8578?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmklMjBzZWElMjB1cmNoaW58ZW58MXx8fHwxNzY1NjE5NDIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0
  },
  {
    id: 5,
    name: "Ikura (Salmon Roe)",
    description: "Large, jewel-like salmon eggs that burst with umami flavor",
    price: "$69.99",
    unit: "per lb",
    minOrder: "1 lb",
    image: "https://images.unsplash.com/photo-1677300348383-0b20a876461a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjByb2UlMjBpa3VyYXxlbnwxfHx8fDE3NjU2MTk0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9
  }
];

export function BulkProducts() {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({
    1: 1,
    2: 1,
    3: 1,
    4: 1,
    5: 1
  });

  const incrementQuantity = (id: number) => {
    setQuantities(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrementQuantity = (id: number, minValue: number) => {
    setQuantities(prev => ({ 
      ...prev, 
      [id]: Math.max(minValue, prev[id] - 1)
    }));
  };

  return (
    <section className="py-20 bg-gray-50" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 text-blue-900">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Premium sushi-grade seafood, carefully selected and delivered fresh
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl mb-2 text-gray-900">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {product.description}
                    </p>
                    <div className="mb-4">
                      <span className="text-2xl text-blue-900">
                        {product.price}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        {product.unit}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">
                      Available for order
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="icon" 
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => decrementQuantity(product.id, parseInt(product.minOrder))}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center">
                          {quantities[product.id]}
                        </span>
                        <Button 
                          size="icon" 
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => incrementQuantity(product.id)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-900 hover:bg-blue-800">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
            Contact Us for Special Orders
          </Button>
        </div>
      </div>
    </section>
  );
}