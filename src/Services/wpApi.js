const API_URL =
  process.env.REACT_APP_WP_API_URL ||
  "https://front6.edukacija.online/backend/wp-json/wp/v2";

// Retrieve all WordPress posts
export const getPosts = async () => {
  try {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
      throw new Error("Could not retrieve WordPress posts");
    }

    return await response.json();
  } catch (error) {
    console.error("WordPress API error:", error);
    return [];
  }
};

// Retrieve one WordPress post
export const getPost = async (id) => {
  try {
    const response = await fetch(`${API_URL}/posts/${id}`);

    if (!response.ok) {
      throw new Error("Could not retrieve WordPress post");
    }

    return await response.json();
  } catch (error) {
    console.error("WordPress API error:", error);
    return null;
  }
};

// Retrieve all WordPress pages
export const getPages = async () => {
  try {
    const response = await fetch(`${API_URL}/pages`);

    if (!response.ok) {
      throw new Error("Could not retrieve WordPress pages");
    }

    return await response.json();
  } catch (error) {
    console.error("WordPress API error:", error);
    return [];
  }
};

// Retrieve one WordPress page by slug
export const getPageBySlug = async (slug) => {
  try {
    const response = await fetch(
      `${API_URL}/pages?slug=${encodeURIComponent(slug)}`
    );

    if (!response.ok) {
      throw new Error("Could not retrieve WordPress page");
    }

    const pages = await response.json();
    return pages.length > 0 ? pages[0] : null;
  } catch (error) {
    console.error("WordPress API error:", error);
    return null;
  }
};

// Retrieve PDF documents from WordPress
export const getDocuments = async () => {
  try {
    const response = await fetch(
     `${API_URL}/media?per_page=100`
    );

    if (!response.ok) {
      throw new Error("Could not retrieve PDF documents");
    }

    return await response.json();
  } catch (error) {
    console.error("WordPress documents error:", error);
    return [];
  }
};