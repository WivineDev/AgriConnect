const express = require('express');
const authenticate = require('../middleware/authenticate');
const authorizeRoles = require('../middleware/authorizeRoles');
const admin = require('../controllers/adminController');
const adminUsers = require('../controllers/adminUsersController');

const router = express.Router();
router.use(authenticate, authorizeRoles('ADMIN'));
router.get('/farmers', (req, res, next) => {
  res.locals.adminUserRoleFilter = 'FARMER';
  return adminUsers.listUsers(req, res, next);
});
router.get('/buyers', (req, res, next) => {
  res.locals.adminUserRoleFilter = 'BUYER';
  return adminUsers.listUsers(req, res, next);
});
router.get('/products', admin.listProducts);
router.patch('/products/:productId/moderation', admin.moderateProduct);
router.get('/reports', admin.listReports);
router.patch('/reports/:reportId', admin.updateReportStatus);
router.get('/stats', admin.getStats);

module.exports = router;
