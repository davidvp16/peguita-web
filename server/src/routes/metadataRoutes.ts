import { Router } from 'express';
import { 
  getAllMetadata, 
  getCategories, 
  getPeriods, 
  getRegions, 
  getCommunes, 
  getPaymentRanges, 
  getJobStatuses, 
  getUserTypes 
} from '../controllers/metadataController';

const router = Router();

router.get('/', getAllMetadata);
router.get('/categories', getCategories);
router.get('/periods', getPeriods);
router.get('/regions', getRegions);
router.get('/communes', getCommunes);
router.get('/payment-ranges', getPaymentRanges);
router.get('/job-statuses', getJobStatuses);
router.get('/user-types', getUserTypes);

export default router;

