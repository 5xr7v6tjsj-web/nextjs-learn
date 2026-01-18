import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "First Blog Page",
  },
  description: "This is the first blog page.",
};

export default function FirstPage() {
  return <h1>This is the First Blog Page</h1>;
}
