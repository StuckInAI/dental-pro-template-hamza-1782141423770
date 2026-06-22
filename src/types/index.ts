export type Procedure = {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  popular?: boolean;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
};

export type Doctor = {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
};
