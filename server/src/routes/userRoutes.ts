import { Router } from 'express';
import { 
  getUser, 
  createUser, 
  updateUser, 
  getUserByEmail 
} from '../controllers/userController';

const router = Router();

router.get('/:id', getUser);
router.get('/email/:email', getUserByEmail);
router.post('/', createUser);
router.put('/:id', updateUser);

export default router;
