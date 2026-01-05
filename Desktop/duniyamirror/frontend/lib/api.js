import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Article API functions
export async function fetchArticles(page = 1, limit = 20) {
    try {
        const response = await axios.get(`${API_URL}/api/articles`, {
            params: { page, limit }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching articles:', error);
        throw error;
    }
}

export async function fetchArticlesByCategory(category, page = 1, limit = 20) {
    try {
        const response = await axios.get(`${API_URL}/api/articles/category/${category}`, {
            params: { page, limit }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching articles by category:', error);
        throw error;
    }
}

export async function fetchBreakingNews() {
    try {
        const response = await axios.get(`${API_URL}/api/articles/breaking`);
        return response.data;
    } catch (error) {
        console.error('Error fetching breaking news:', error);
        throw error;
    }
}

export async function fetchArticleStats() {
    try {
        const response = await axios.get(`${API_URL}/api/articles/stats`);
        return response.data;
    } catch (error) {
        console.error('Error fetching article stats:', error);
        throw error;
    }
}

// Blog API functions
export async function fetchBlogs(page = 1, limit = 20) {
    try {
        const response = await axios.get(`${API_URL}/api/blogs`, {
            params: { page, limit }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching blogs:', error);
        throw error;
    }
}

export async function fetchBlogBySlug(slug) {
    try {
        const response = await axios.get(`${API_URL}/api/blogs/${slug}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching blog by slug:', error);
        throw error;
    }
}

export async function fetchBlogStats() {
    try {
        const response = await axios.get(`${API_URL}/api/blogs/stats`);
        return response.data;
    } catch (error) {
        console.error('Error fetching blog stats:', error);
        throw error;
    }
}

export async function generateBlog() {
    try {
        const response = await axios.post(`${API_URL}/api/blogs/generate`);
        return response.data;
    } catch (error) {
        console.error('Error generating blog:', error);
        throw error;
    }
}
