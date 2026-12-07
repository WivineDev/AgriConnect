const prisma = require('../config/prisma');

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

const allowedReasons = new Set(['inappropriate', 'misleading', 'spam', 'prohibited', 'other']);

const submit = asyncHandler(async (req, res) => {
  const productId = parseId(req.params.productId, 'productId');
  const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim().toLowerCase() : '';
  const description = req.body?.description;
  if (!allowedReasons.has(reason)) {
    return res.status(400).json({ success: false, message: 'reason must be inappropriate, misleading, spam, prohibited, or other' });
  }
  if (description !== undefined && (typeof description !== 'string' || description.length > 5000)) {
    return res.status(400).json({ success: false, message: 'description must be at most 5000 characters' });
  }
  const product = await prisma.products.findFirst({
    where: { product_id: productId, archived_at: null },
    select: { product_id: true },
  });
  if (!product) return res.status(404).json({ success: false, message: 'Product listing not found' });

  const report = await prisma.listing_reports.create({
    data: {
      product_id: productId,
      reporter_id: req.user.id,
      reason,
      description: description?.trim() || null,
    },
    select: { report_id: true, product_id: true, report_status: true, created_at: true },
  });
  return res.status(201).json({
    success: true,
    message: 'Product report submitted for review',
    data: { reportId: report.report_id, productId: report.product_id, status: report.report_status, createdAt: report.created_at },
  });
});

module.exports = { submit };
