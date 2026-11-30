// Every internal URL in one place.
export const paths = {
  home: "/",
  about: "/about",
  contact: "/contact",
  /** The contact form, pre-filled with the visitor's enquiry list */
  enquiryForm: "/contact?list=1",
  collections: (slug?: string) => (slug ? `/collections/${slug}` : "/collections"),
  product: (id: string) => `/products/${id}`,
};
