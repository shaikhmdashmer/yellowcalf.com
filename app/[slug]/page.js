import Link from "next/link";
import { WPBACKEND_WEBSITE_URL } from "../config";
import "../css/otherinnerpages.css";
import InnerPagesHeroSection from "../components/InnerPagesHeroSection";
import InnerPageContent from "../components/InnerPageContent";
import PageNotFound from "../components/PageNotFound";
import BlogPostContent from "../components/Blog/BlogPostContent"; 
import CategoryPageContent from "../components/Blog/CategoryPageContent"; // Component for categories

// Fetch slugs for pages, posts, and categories dynamically
export async function generateStaticParams() {
  const response = await fetch(`${WPBACKEND_WEBSITE_URL}graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetAllSlugs {
          pages(first: 100) {
            nodes {
              slug
            }
          }
          posts(first: 100) {
            nodes {
              slug
            }
          }
          categories(first: 100) {
            nodes {
              slug
            }
          }
        }
      `,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch slugs");
  }

  const { data } = await response.json();

  const pageSlugs = data.pages.nodes.map((page) => ({ slug: page.slug }));
  const postSlugs = data.posts.nodes.map((post) => ({ slug: post.slug }));
  const categorySlugs = data.categories.nodes.map((category) => ({ slug: category.slug }));

  return [...pageSlugs, ...postSlugs, ...categorySlugs]; // Combine all slugs
}

// Fetch metadata dynamically for pages, posts, and categories
export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const response = await fetch(`${WPBACKEND_WEBSITE_URL}graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query GetMetadata {
            page(id: "${slug}", idType: URI) {
              seo {
                title
                metaDesc
              }
            }
            post(id: "${slug}", idType: SLUG) {
              seo {
                title
                metaDesc
              }
            }
            category(id: "${slug}", idType: SLUG) {
              name
              description
            }
          }
        `,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch metadata");
    }

    const { data } = await response.json();
    const seoData = data.page?.seo || data.post?.seo;
    const categoryData = data.category;

    if (seoData) {
      return {
        title: seoData.title || "YellowCalf",
        description: seoData.metaDesc || "Empowering Education Through Innovative Technology",
      };
    }

    if (categoryData) {
      return {
        title: categoryData.name || "Category - YellowCalf",
        description: categoryData.description || "Explore this category",
      };
    }

    return {
      title: "Page Not Found - YellowCalf",
      description: "This page does not exist.",
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    return {
      title: "Error - YellowCalf",
      description: "Something went wrong while fetching metadata.",
    };
  }
}

// Main component for handling pages, posts, and categories
export default async function PagePostCategory({ params }) {
  const { slug } = await params;

  try {
    const response = await fetch(`${WPBACKEND_WEBSITE_URL}graphql`, {
      method: "POST",
      next: { revalidate: 10 },
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query GetContent {
            page(id: "${slug}", idType: URI) {
              title
              slug
              featuredImage {
                node {
                  sourceUrl
                }
              }
              content(format: RENDERED)
              databaseId
            }
            post(id: "${slug}", idType: SLUG) {
              title
              slug
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              content(format: RENDERED)
              databaseId
              date
              author {
                node {
                  name
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
            category(id: "${slug}", idType: SLUG) {
              name
              description
              count
              databaseId
              posts {
                nodes {
                  title
                  slug
                  excerpt
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                }
              }
            }
          }
        `,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const { data } = await response.json();

    console.log('page data', data)

    // If it's a page
    if (data?.page?.slug === slug) {
      return (
        <>
          <InnerPagesHeroSection
            pageTitle={data.page.title}
            description={data.page.excerpt}
            imageUrl={data.page.featuredImage?.node?.sourceUrl}
          />
          <InnerPageContent pageContent={data.page.content} pageId={data.page.databaseId} />
        </>
      );
    }

    // If it's a post
    if (data?.post?.slug === slug) {
      return (
        <>
          <BlogPostContent
            postTitle={data.post.title}
            description={data.post.excerpt}
            imageUrl={data.post.featuredImage?.node?.sourceUrl}
            content={data.post.content}
            date={data.post.date}
            author={data.post.author?.node?.name}
            categories={data.post.categories?.nodes}
          />
        </>
      );
    }

    // If it's a category
    if (data?.category?.name) {
      return (
        <>
          <CategoryPageContent
            categoryTitle={data.category.name}
            description={data.category.description}
            posts={data.category.posts.nodes} // List of posts under this category
            count={data.category.count}
            slug={slug}
            databaseId={data.category.databaseId}
          />
        </>
      );
    }

    // If none match, return 404
    return (
      <PageNotFound pageTitle="404 Page Not Found" description="The page you are looking for does not exist." />
    );
  } catch (error) {
    console.error("Error fetching page, post, or category data:", error);
    return <p>Something went wrong. Please try again later.</p>;
  }
}
