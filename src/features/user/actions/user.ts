'use server';

import type { User, UserCreate, UserUpdate } from '@/user/types/user';

import { selectUserSchema } from '@/features/user/schema/userSchema';
import { checkOwnership } from '@/lib/auth';
import { validateData } from '@/lib/utils/validateData';
import { insertUser, updateUser } from '@/user/data-access/user';

export async function createUser(user: UserCreate) {
  try {
    const ownership = await checkOwnership(user.clerkId);
    if (!ownership) {
      return {
        success: false,
        error: 'You are not authorized to create this user. Please try again.',
      };
    }
    const newUser = await insertUser(user);
    if (!newUser) {
      return {
        success: false,
        error: 'Failed to create user. Please try again.',
      };
    }
    return { success: true, data: newUser };
  } catch (error) {
    console.error('Error creating user:', error);
    return {
      success: false,
      error: 'Failed to create user. Please try again.',
    };
  }
}

export async function modifyUser(user: User) {
  try {
    const ownership = await checkOwnership(user.clerkId);
    if (!ownership) {
      return {
        success: false,
        error: 'You are not authorized to update this user. Please try again.',
      };
    }
    const result = validateData<UserUpdate>(user, selectUserSchema);
    if (!result.success) {
      return result;
    }
    const validatedUser = result.data;
    const updatedUser = await updateUser(validatedUser);
    if (!updatedUser) {
      return {
        success: false,
        error: 'Failed to update user. Please try again.',
      };
    }
    return { success: true, data: updatedUser };
  } catch (error) {
    console.error('Error updating user:', error);
    return {
      success: false,
      error: 'Failed to update user. Please try again.',
    };
  }
}
