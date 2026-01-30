import { Request, Response } from 'express';
import { getDatabase } from '../../database';
import {
  validateAccountId,
  validateCreateOrUpdateAccount,
  validatePatchAccount,
} from './validators';

const COLLECTION_NAME = 'accounts';

export async function listAccounts(req: Request, res: Response): Promise<void> {
  try {
    const db = await getDatabase();
    const accounts = await db.collection(COLLECTION_NAME).find({}).toArray();
    res.json(accounts);
  } catch (error) {
    console.error('Error fetching accounts:', error);
    res.status(500).json({ error: 'Failed to fetch accounts' });
  }
}

export async function getAccount(req: Request, res: Response): Promise<void> {
  try {
    const idResult = validateAccountId(req.params.id);
    if (!idResult.success) {
      res.status(400).json({ error: idResult.error });
      return;
    }
    const id = idResult.data;

    const db = await getDatabase();
    const account = await db.collection(COLLECTION_NAME).findOne({ _id: id });

    if (!account) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    res.json(account);
  } catch (error) {
    console.error('Error fetching account:', error);
    res.status(500).json({ error: 'Failed to fetch account' });
  }
}

export async function createAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const parsed = validateCreateOrUpdateAccount(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid request body',
        details: parsed.error.issues,
      });
      return;
    }

    const db = await getDatabase();
    const payload = {
      ...parsed.data,
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTION_NAME).insertOne(payload);
    const account = await db
      .collection(COLLECTION_NAME)
      .findOne({ _id: result.insertedId });

    res.status(201).json(account);
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({ error: 'Failed to create account' });
  }
}

export async function replaceAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const idResult = validateAccountId(req.params.id);
    if (!idResult.success) {
      res.status(400).json({ error: idResult.error });
      return;
    }
    const id = idResult.data;

    const parsed = validateCreateOrUpdateAccount(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid request body',
        details: parsed.error.issues,
      });
      return;
    }

    const db = await getDatabase();
    const existing = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    const replacement = {
      ...parsed.data,
      createdAt: existing.createdAt,
      updatedAt: new Date(),
    };

    await db.collection(COLLECTION_NAME).replaceOne({ _id: id }, replacement);
    const account = await db.collection(COLLECTION_NAME).findOne({ _id: id });

    res.json(account);
  } catch (error) {
    console.error('Error replacing account:', error);
    res.status(500).json({ error: 'Failed to replace account' });
  }
}

export async function updateAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const idResult = validateAccountId(req.params.id);
    if (!idResult.success) {
      res.status(400).json({ error: idResult.error });
      return;
    }
    const id = idResult.data;

    const parsed = validatePatchAccount(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid request body',
        details: parsed.error.issues,
      });
      return;
    }

    const db = await getDatabase();
    const existing = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    await db.collection(COLLECTION_NAME).updateOne(
      { _id: id },
      { $set: { ...parsed.data, updatedAt: new Date() } }
    );

    const account = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    res.json(account);
  } catch (error) {
    console.error('Error updating account:', error);
    res.status(500).json({ error: 'Failed to update account' });
  }
}

export async function deleteAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const idResult = validateAccountId(req.params.id);
    if (!idResult.success) {
      res.status(400).json({ error: idResult.error });
      return;
    }
    const id = idResult.data;

    const db = await getDatabase();
    const result = await db.collection(COLLECTION_NAME).deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting account:', error);
    res.status(500).json({ error: 'Failed to delete account' });
  }
}
