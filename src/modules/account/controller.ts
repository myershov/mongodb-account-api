import { Request, Response } from 'express';
import { getCollection } from '@database';
import { ObjectId } from 'mongodb';
import { CreateOrUpdateAccountPayload, accountScopeEnum } from './model';

const COLLECTION_NAME = 'accounts';

/**
 * @name listAccounts
 * @description Retrieves all accounts from the database
 */
export async function listAccounts(req: Request, res: Response): Promise<void> {
  try {
    const collection = await getCollection(COLLECTION_NAME);
    const accounts = await collection.find({}).toArray();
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

    const collection = await getCollection(COLLECTION_NAME);
    const account = await collection.findOne({ _id: id });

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

    const document = {
      ...payload,
      createdAt: new Date(),
    };

    const collection = await getCollection(COLLECTION_NAME);
    const result = await collection.insertOne(document);
    const account = await collection.findOne({ _id: result.insertedId });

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

    const collection = await getCollection(COLLECTION_NAME);
    const existing = await collection.findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    const replacement = {
      ...payload,
      createdAt: existing.createdAt,
      updatedAt: new Date(),
    };

    collection.replaceOne({ _id: id }, replacement);
    const account = collection.findOne({ _id: id });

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

    const collection = await getCollection(COLLECTION_NAME);
    const existing = await collection.findOne({ _id: id });
    if (!existing) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    await collection.updateOne(
      { _id: id },
      { $set: { ...patch, updatedAt: new Date() } }
    );

    const account = await collection.findOne({ _id: id });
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

    const collection = await getCollection(COLLECTION_NAME);
    const result = await collection.deleteOne({ _id: id });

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

/**
 * @name getAccountStats
 * @description Returns the count of accounts grouped by scope (account, prospect, child)
 */
export async function getAccountStats(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const pipeline = [
      {
        $group: {
          _id: '$scope',
          count: { $sum: 1 },
        },
      },
    ];

    const collection = await getCollection(COLLECTION_NAME);
    const results = await collection.aggregate(pipeline).toArray();

    const enumValues = accountScopeEnum.options;
    const stats = enumValues.reduce(
      (acc, scope) => {
        acc[scope] = 0;
        return acc;
      },
      {} as Record<string, number>
    );

    for (const result of results) {
      const scope = result._id as string;
      if (scope in stats) {
        stats[scope] = result.count;
      }
    }

    res.json(stats);
  } catch (error) {
    console.error('Error fetching account stats:', error);
    res.status(500).json({ error: 'Failed to fetch account stats' });
  }
}
