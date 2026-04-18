const axios = require('axios');
require('dotenv').config();

const FB_BASE_URL = 'https://graph.facebook.com/v19.0';
const token = process.env.FB_PAGE_ACCESS_TOKEN;

const fbService = {
    getPageInfo: (pageId) => axios.get(`${FB_BASE_URL}/${pageId}`, {
        params: { access_token: token }
    }),

    getPosts: (pageId) => axios.get(`${FB_BASE_URL}/${pageId}/feed`, {
        params: { access_token: token }
    }),

    createPost: (pageId, message) => axios.post(`${FB_BASE_URL}/${pageId}/feed`, {
        message,
        access_token: token
    }),

    deletePost: (postId) => axios.delete(`${FB_BASE_URL}/${postId}`, {
        params: { access_token: token }
    }),

    getComments: (postId) => axios.get(`${FB_BASE_URL}/${postId}/comments`, {
        params: { access_token: token }
    }),

    getLikes: (postId) => axios.get(`${FB_BASE_URL}/${postId}/likes`, {
        params: { summary: true, access_token: token }
    }),

    getInsights: (pageId) => axios.get(`${FB_BASE_URL}/${pageId}/insights`, {
        params: {
            metric: 'page_impressions,page_engagements',
            access_token: token
        }
    })
};

module.exports = fbService;