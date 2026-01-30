import { Request, Response } from 'express';
import { getDatabase } from '@database';
import { ObjectId } from 'mongodb';
import { CreateOrUpdateAccountPayload } from './model';

const COLLECTION_NAME = 'accounts';

/**
 * @name listAccounts
 * @description Retrieves all accounts from the database
 */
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

/**
 * @name getAccount
 * @description Retrieves a single account by ID from the database
 */
export async function getAccount(req: Request, res: Response): Promise<void> {
  try {
    const id = new ObjectId(req.params.id);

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

/**
 * @name createAccount
 * @description Creates a new account with the provided payload and sets createdAt timestamp
 */
export async function createAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const payload = req.body as CreateOrUpdateAccountPayload;

    const db = await getDatabase();
    const document = {
      ...payload,
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTION_NAME).insertOne(document);
    const account = await db
      .collection(COLLECTION_NAME)
      .findOne({ _id: result.insertedId });

    res.status(201).json(account);
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({ error: 'Failed to create account' });
  }
}

/**
 * @name replaceAccount
 * @description Completely replaces an existing account, preserving createdAt and setting updatedAt
 */
export async function replaceAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = new ObjectId(req.params.id);

    const payload = req.body as CreateOrUpdateAccountPayload;

    const db = await getDatabase();
    const existing = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    const replacement = {
      ...payload,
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

/**
 * @name updateAccount
 * @description Partially updates an existing account with only the provided fields and sets updatedAt
 */
export async function updateAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = new ObjectId(req.params.id);

    const patch = req.body as Partial<CreateOrUpdateAccountPayload>;

    const db = await getDatabase();
    const existing = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    await db
      .collection(COLLECTION_NAME)
      .updateOne({ _id: id }, { $set: { ...patch, updatedAt: new Date() } });

    const account = await db.collection(COLLECTION_NAME).findOne({ _id: id });
    res.json(account);
  } catch (error) {
    console.error('Error updating account:', error);
    res.status(500).json({ error: 'Failed to update account' });
  }
}

/**
 * @name deleteAccount
 * @description Deletes an account from the database by ID
 */
export async function deleteAccount(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = new ObjectId(req.params.id);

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
