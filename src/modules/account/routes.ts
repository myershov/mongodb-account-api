import { Router } from 'express';
import {
  listAccounts,
  getAccount,
  createAccount,
  replaceAccount,
  updateAccount,
  deleteAccount,
} from './controller';
import {  routerOptions } from '../../utils/http';

const router = Router();

router.get('/', listAccounts);
router.post('/', createAccount);

router.get('/:id', getAccount);
router.put('/:id', replaceAccount);
router.patch('/:id', updateAccount);
router.delete('/:id', deleteAccount);

routerOptions(router, '/');
routerOptions(router, '/:id');

export { router as accountRouter };
