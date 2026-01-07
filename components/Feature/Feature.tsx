import { BadgeCheck, Truck, CalendarCheck, Van, Calendar, CalendarArrowDown } from "lucide-react";

export default function FeaturesBar() {
  return (
    <section className="w-full bg-indigo-900 py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-white text-center font-serif ">
          
          {/* Feature 1 */}
          <div className="flex flex-col items-center border-r border-indigo-700 pr-6 md:pr-0 md:border-r-0 md:pb-0 pb-6">
            <BadgeCheck size={80} className="mb-4" />
            <h3 className="text-xl font-semibold mb-2 ">
              Genuine Products
            </h3>
            <p className="text-sm text-indigo-100 max-w-xs  ">
              Carefully sourced genuine products you can trust.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center">
            <Van size={80} className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Home Delivery
            </h3>
            <p className="text-sm text-indigo-100 max-w-xs">
              Safe, timely delivery of baby essentials to your home.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center">
            <CalendarArrowDown size={80} className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Vaccine Schedules
            </h3>
            <p className="text-sm text-indigo-100 max-w-xs">
              Timely reminders for vaccination schedules.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
