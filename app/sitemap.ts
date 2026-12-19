
import type { MetadataRoute } from "next";
import { products } from "@/components/products/productData";
import { manufacturingServices } from "@/components/manufacturing/serviceData";
import { industries } from "@/components/industries/industryData";
import { resourcePages } from "@/components/resources/resourceData";
import { absoluteUrl } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/products",
    "/manufacturing",
    "/industries",
    "/resources",
    "/contact",
    "/request-a-quote",
    "/resources/size-guide",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
  ];

  const productPages = products.map((product) => `/products/${product.slug}`);
  const servicePages = manufacturingServices.map(
    (service) => `/services/${service.slug}`
  );
  const industryPages = industries.map(
    (industry) => `/industries/${industry.slug}`
  );
  const resourceRoutePages = resourcePages.map(
    (resource) => `/resources/${resource.slug}`
  ).filter((path) => path !== "/resources/blog");
  const blogPages = getAllPosts().map((post) => `/resources/blog/${post.slug}`);

  const allPages = [
    ...staticPages,
    ...productPages,
    ...servicePages,
    ...industryPages,
    ...resourceRoutePages,
    "/resources/blog",
    ...blogPages,
  ];

  return [...new Set(allPages)].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(path.startsWith("/resources/blog/") ? (getAllPosts().find((post) => `/resources/blog/${post.slug}` === path)?.updatedAt ?? getAllPosts().find((post) => `/resources/blog/${post.slug}` === path)?.publishedAt ?? "2026-12-19") : "2026-12-19"),
    changeFrequency: "monthly",
    priority:
      path === ""
        ? 1
        : staticPages.includes(path) ? 0.8 : 0.7,
  }));
}
