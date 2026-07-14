import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/AuthProvider';
import { db } from '@/lib/firebase';
import { emptyLlmConfig, type LlmConfig } from './types';

/**
 * The user's LLM config is stored under their own account:
 *   users/{uid}/private/llm
 * The `private` subcollection is locked to the owner by Firestore rules, so the
 * API key is only ever readable by the signed-in user on their own devices.
 */
function llmDocRef(uid: string) {
  return doc(db, 'users', uid, 'private', 'llm');
}

export function useLlmConfig() {
  const { user } = useAuth();
  const uid = user?.uid;

  return useQuery({
    queryKey: ['llmConfig', uid],
    enabled: !!uid,
    queryFn: async (): Promise<LlmConfig> => {
      const snap = await getDoc(llmDocRef(uid!));
      return snap.exists() ? (snap.data() as LlmConfig) : emptyLlmConfig;
    },
  });
}

export function useSaveLlmConfig() {
  const { user } = useAuth();
  const uid = user?.uid;
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (config: LlmConfig) => {
      if (!uid) throw new Error('Not signed in');
      await setDoc(llmDocRef(uid), config, { merge: true });
      return config;
    },
    onSuccess: (config) => {
      qc.setQueryData(['llmConfig', uid], config);
    },
  });
}
