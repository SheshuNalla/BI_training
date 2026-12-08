export function sendSuccess(res, data, status = 200) {
    return res.status(status).json({
        success: true,
        data,
    });
}
//# sourceMappingURL=api-response.js.map