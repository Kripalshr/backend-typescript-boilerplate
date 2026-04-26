import { Router } from 'express';
import { healthCheck } from '../modules/health/health.controller';
import userRoutes from '../modules/user/user.routes';

const router = Router();

// Health check
router.get('/health', healthCheck);

// Feature modules
router.use('/users', userRoutes);

export default router;
