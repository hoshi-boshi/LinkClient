import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Star, ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Atlantic Salmon Fillet",
    price: "$32.99",
    unit: "per lb",
    image: "https://images.unsplash.com/photo-1610294394708-7053ca773103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbG1vbiUyMGZpbGxldHxlbnwxfHx8fDE3NjU2MTkwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 127
  },
  {
    id: 2,
    name: "Live Maine Lobster",
    price: "$45.99",
    unit: "per lb",
    image: "https://images.unsplash.com/photo-1650081484817-582d41d82f8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2JzdGVyJTIwc2VhZm9vZHxlbnwxfHx8fDE3NjU2MTkwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0,
    reviews: 93
  },
  {
    id: 3,
    name: "Jumbo Gulf Shrimp",
    price: "$28.99",
    unit: "per lb",
    image: "https://images.unsplash.com/photo-1674066621842-8c830e392618?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBwcmF3bnN8ZW58MXx8fHwxNzY1NjE5MDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 156
  },
  {
    id: 4,
    name: "Fresh Oysters",
    price: "$24.99",
    unit: "per dozen",
    image: "https://images.unsplash.com/photo-1553003364-1835901e5a8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxveXN0ZXJzJTIwcGxhdGV8ZW58MXx8fHwxNzY1NTU2NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 84
  },
  {
    id: 5,
    name: "Ahi Tuna Steak",
    price: "$38.99",
    unit: "per lb",
    image: "https://images.unsplash.com/photo-1583953595980-e58272121563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwc3RlYWt8ZW58MXx8fHwxNzY1NjE5MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 112
  },
  {
    id: 6,
    name: "Sea Scallops",
    price: "$34.99",
    unit: "per lb",
    image: "https://images.unsplash.com/photo-1581073759002-70a0a2044072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FsbG9wcyUyMHNlYWZvb2R8ZW58MXx8fHwxNzY1NjE5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 98
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-gray-50" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 text-blue-900">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handpicked selection of the finest seafood from sustainable sources
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm">{product.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl mb-2 text-gray-900">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {product.reviews} reviews
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl text-blue-900">
                      {product.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      {product.unit}
                    </span>
                  </div>
                  <Button size="sm" className="bg-blue-900 hover:bg-blue-800">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
