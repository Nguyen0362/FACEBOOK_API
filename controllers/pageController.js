const fbService = require('../services/fbService');

function sendError(res, error, defaultMessage) {
    const details = error.response?.data || error.message || 'Lỗi không xác định';
    const status = error.response?.status || 500;

    console.error(defaultMessage, {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
    });

    res.status(status).json({
        error: defaultMessage,
        details,
    });
}

exports.getPageDetail = async (req, res) => {
    try {
        const response = await fbService.getPageInfo(req.params.pageId);
        res.json(response.data);
    } catch (error) {
        sendError(res, error, 'Lỗi kết nối Facebook');
    }
};

exports.createPost = async (req, res) => {
    try {
        const { message } = req.body;
        const response = await fbService.createPost(req.params.pageId, message);
        res.status(201).json(response.data);
    } catch (error) {
        sendError(res, error, 'Không thể đăng bài');
    }
};

// Lấy danh sách bài viết
exports.getPosts = async (req, res) => {
    try {
        const response = await fbService.getPosts(req.params.pageId);
        res.json(response.data);
    } catch (error) {
        sendError(res, error, 'Không thể lấy danh sách bài viết');
    }
};

// Xóa bài viết
exports.deletePost = async (req, res) => {
    try {
        const response = await fbService.deletePost(req.params.postId);
        res.json({ message: 'Xóa bài thành công', data: response.data });
    } catch (error) {
        sendError(res, error, 'Lỗi khi xóa bài');
    }
};

exports.getComments = async (req, res) => {
    try {
        const response = await fbService.getComments(req.params.postId);
        res.json(response.data);
    } catch (error) {
        sendError(res, error, 'Lỗi lấy bình luận');
    }
};

exports.getLikes = async (req, res) => {
    try {
        const response = await fbService.getLikes(req.params.postId);
        res.json(response.data);
    } catch (error) {
        sendError(res, error, 'Lỗi lấy lượt like');
    }
};

exports.getInsights = async (req, res) => {
    try {
        const response = await fbService.getInsights(req.params.pageId);
        res.json(response.data);
    } catch (error) {
        sendError(res, error, 'Lỗi lấy thống kê (Insights)');
    }
};