
import { getTestimonials } from "@/lib/data/testimonials";
import { TestimonialsClient } from "./TestimonialsClient";

const Testimonials = async () => {
  const testimonials = await getTestimonials();
  return <TestimonialsClient testimonials={testimonials} />;
};

export default Testimonials;
