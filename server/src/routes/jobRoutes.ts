import { Router } from 'express';
import { 
  getJobs, 
  getJobById, 
  createJob, 
  updateJob, 
  deleteJob, 
  getUserJobs, 
  discardJob 
} from '../controllers/jobController';

const router = Router();

router.get('/', getJobs);
router.get('/user/:userId', getUserJobs);
router.get('/:id', getJobById);
router.post('/', createJob);
router.patch('/:id/discard', discardJob);
router.put('/:id', updateJob);
router.delete('/:id', deleteJob);

export default router;

