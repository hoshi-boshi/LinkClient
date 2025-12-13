import { Award, Truck, Leaf, Clock } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Award,
    title: "Premium Quality",
    description: "We purchase in bulk from trusted suppliers and ensure only the finest sushi-grade products reach you."
  },
  {
    id: 2,
    icon: Truck,
    title: "Convenient Pickup",
    description: "Easy pickup at our University/Dundas location. Flash-frozen to maintain peak freshness."
  },
  {
    id: 3,
    icon: Leaf,
    title: "Sustainable Sourcing",
    description: "All our products come from certified sustainable sources, protecting our oceans for future generations."
  },
  {
    id: 4,
    icon: Clock,
    title: "Always Fresh",
    description: "Fresh inventory regularly. We never compromise on quality or freshness."
  }
];

export function QualitySection() {
  return (
    <section className="py-20 bg-blue-900 text-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1514747975201-4715db583da9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc2NTU5MzcwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Ocean waves"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl mb-6">
              Why Choose Link?
            </h2>
            <p className="text-xl text-blue-100 mb-12">
              We source premium sushi-grade seafood in bulk and make it available for pickup at University/Dundas. Quality, freshness, and customer satisfaction are our top priorities.
            </p>

            <div className="space-y-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.id} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-blue-100">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}