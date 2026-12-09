
const adminModel = require('../models/adminModel');

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function parseId(value, label) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) {
    throw Object.assign(new Error(`${label} must be a positive integer`), { status: 400 });
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id)) throw Object.assign(new Error(`${label} must be a positive integer`), { status: 400 });
  return id;
}

function pageParams(query) {
  const rawLimit = query.limit === undefined ? '50' : query.limit;
  const rawOffset = query.offset === undefined ? '0' : query.offset;
  if (typeof rawLimit !== 'string' || !/^\d+$/.test(rawLimit)) throw Object.assign(new Error('limit must be an integer from 1 to 100'), { status: 400 });
  if (typeof rawOffset !== 'string' || !/^\d+$/.test(rawOffset)) throw Object.assign(new Error('offset must be a non-negative integer'), { status: 400 });
  const limit = Number(rawLimit);
  const offset = Number(rawOffset);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw Object.assign(new Error('limit must be an integer from 1 to 100'), { status: 400 });
  if (!Number.isSafeInteger(offset)) throw Object.assign(new Error('offset must be a non-negative integer'), { status: 400 });
  return { limit, offset };
}

const listProducts = asyncHandler(async (req, res) => {
  const status = req.query.status === undefined ? 'all' : req.query.status;
  if (typeof status !== 'string' || !['all', 'available', 'unavailable', 'archived'].includes(status)) {
    return res.status(400).json({ success: false, message: 'status must be all, available, unavailable, or archived' });
  }
  const data = await adminModel.listProducts({ status: status === 'all' ? null : status, ...pageParams(req.query) });
  return res.json({ success: true, data });
});

const listReports = asyncHandler(async (req, res) => {
  const status = req.query.status;
  const validStatuses = ['pending', 'reviewed', 'resolved', 'dismissed'];
  if (status !== undefined && (typeof status !== 'string' || !validStatuses.includes(status))) {
    return res.status(400).json({ success: false, message: 'status must be pending, reviewed, resolved, or dismissed' });
  }
  const data = await adminModel.listReports({ status, ...pageParams(req.query) });
  return res.json({ success: true, data });
});

const updateReportStatus = asyncHandler(async (req, res) => {
  const reportId = parseId(req.params.reportId, 'reportId');
  const status = req.body?.status;
  if (typeof status !== 'string' || !['pending', 'reviewed', 'resolved', 'dismissed'].includes(status)) {
    return res.status(400).json({ success: false, message: 'status must be pending, reviewed, resolved, or dismissed' });
  }
  const report = await adminModel.updateReportStatus(reportId, status);
  if (!report) return res.status(404).json({ success: false, message: 'Report not found' });
  return res.json({ success: true, message: 'Report status updated', data: { report } });
});

const moderateProduct = asyncHandler(async (req, res) => {
  const productId = parseId(req.params.productId, 'productId');
  const action = req.body?.action;
  const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim() : '';
  if (!['disable', 'restore'].includes(action)) {
    return res.status(400).json({ success: false, message: 'action must be disable or restore' });
  }
  if (req.body?.reason !== undefined && (typeof req.body.reason !== 'string' || req.body.reason.length > 2000)) {
    return res.status(400).json({ success: false, message: 'reason must be at most 2000 characters' });
  }
  const product = await adminModel.moderateProduct({ productId, adminId: req.user.id, action, reason });
  return res.json({ success: true, message: `Product listing ${action === 'disable' ? 'disabled' : 'restored'}`, data: { product } });
});

const getStats = asyncHandler(async (req, res) => {
  const stats = await adminModel.getStats();
  return res.json({ success: true, data: { stats } });
});

module.exports = { listProducts, listReports, updateReportStatus, moderateProduct, getStats };
