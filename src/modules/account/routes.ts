import { Router } from 'express';
import {
  listAccounts,
  getAccount,
  createAccount,
  replaceAccount,
  updateAccount,
  deleteAccount,
} from './controller';
import { routerOptions } from '../../utils/http';
import {
  validateCreateAccountBody as validateCreate,
  validatePatchAccountBody as validatePatch,
  validateReplaceAccountBody as validateReplace,
} from './validators';

import { validateObjectIdParam } from '../../utils/validators';

const validateId = validateObjectIdParam('id', 'account ID');

const router = Router();

router.get('/', listAccounts);
router.post('/', validateCreate, createAccount);

router.get('/:id', validateId, getAccount);
router.put('/:id', validateId, validateReplace, replaceAccount);
router.patch('/:id', validateId, validatePatch, updateAccount);
router.delete('/:id', validateId, deleteAccount);

routerOptions(router, '/');
routerOptions(router, '/:id');

export { router as accountRouter };
