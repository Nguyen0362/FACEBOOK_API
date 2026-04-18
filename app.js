const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const pageController = require('./controllers/pageController');

const app = express();
app.use(express.json());

// Cấu hình Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Facebook Page API',
            version: '1.0.0',
            description: 'API kết nối Facebook Graph API',
        },
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
    },
    apis: ['./app.js'], // Trỏ trực tiếp vào file này
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @openapi
 * /api/page/{pageId}:
 *   get:
 *     tags: [Page API]
 *     summary: Lấy thông tin Page
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
app.get('/api/page/:pageId', pageController.getPageDetail);

/**
 * @openapi
 * /api/page/{pageId}/posts:
 *   get:
 *     tags: [Page API]
 *     summary: Lấy danh sách bài viết
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 *   post:
 *     tags: [Page API]
 *     summary: Đăng bài viết mới lên Page
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đã đăng bài thành công
 */
app.get('/api/page/:pageId/posts', pageController.getPosts);
app.post('/api/page/:pageId/posts', pageController.createPost);

/**
 * @openapi
 * /api/page/post/{postId}:
 *   delete:
 *     tags: [Page API]
 *     summary: Xóa bài viết theo ID
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Đã xóa thành công
 */
app.delete('/api/page/post/:postId', pageController.deletePost);

/**
 * @openapi
 * /api/page/post/{postId}/comments:
 *   get:
 *     tags: [Page API]
 *     summary: Lấy danh sách bình luận của bài viết
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
app.get('/api/page/post/:postId/comments', pageController.getComments);

/**
 * @openapi
 * /api/page/post/{postId}/likes:
 *   get:
 *     tags: [Page API]
 *     summary: Lấy danh sách lượt like bài viết
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
app.get('/api/page/post/:postId/likes', pageController.getLikes);

/**
 * @openapi
 * /api/page/{pageId}/insights:
 *   get:
 *     tags: [Page API]
 *     summary: Xem thống kê (Insights) của Page
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
app.get('/api/page/:pageId/insights', pageController.getInsights);

app.listen(3000, () => console.log('Server chạy tại http://localhost:3000/api-docs'));