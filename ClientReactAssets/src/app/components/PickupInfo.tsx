import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Card } from "./ui/card";

export function PickupInfo() {
  return (
    <section className="py-20 bg-gray-50" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 text-blue-900">
            Pickup Information
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visit us at our University/Dundas location to collect your order
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="text-lg mb-2 text-gray-900">
              Location
            </h3>
            <p className="text-gray-600">
              University/Dundas
              <br />
              Toronto, ON
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="text-lg mb-2 text-gray-900">
              Pickup Hours
            </h3>
            <p className="text-gray-600">
              Mon-Fri: 10am - 7pm
              <br />
              Sat-Sun: 11am - 6pm
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-teal-100 text-teal-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="text-lg mb-2 text-gray-900">
              Phone
            </h3>
            <p className="text-gray-600">
              (555) 123-4567
              <br />
              Call for availability
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 text-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="text-lg mb-2 text-gray-900">
              Email
            </h3>
            <p className="text-gray-600">
              hello@oceanfinest.com
              <br />
              We'll respond within 24h
            </p>
          </Card>
        </div>

        <div className="mt-12 bg-blue-900 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl mb-4">
            How to Order
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                1
              </div>
              <h4 className="text-lg mb-2">Place Your Order</h4>
              <p className="text-blue-100">
                Browse our products and add items to your cart, or contact us directly
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                2
              </div>
              <h4 className="text-lg mb-2">Get Confirmation</h4>
              <p className="text-blue-100">
                We'll confirm your order and let you know when it's ready for pickup
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                3
              </div>
              <h4 className="text-lg mb-2">Pickup at Location</h4>
              <p className="text-blue-100">
                Visit our University/Dundas location during pickup hours to collect your order
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
