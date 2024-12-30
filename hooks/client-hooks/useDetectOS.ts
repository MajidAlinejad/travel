'use client';

import { useEffect, useState } from 'react';

import type { UserOS } from '@/types/user-os';
import { detectOS } from '@/util/detect-os';
import { getArchitecture } from '@/util/get-architecture';

type UserOSState = {
  os: UserOS;
  architecture: string;
};

const useDetectOS = () => {
  const [userOSState, setUserOSState] = useState<UserOSState>({
    os: 'LOADING',
    architecture: 'ARM',
  });

  useEffect(() => {
    Promise.all([getArchitecture()]).then(([architecture]) => {
      setUserOSState({
        os: detectOS(),
        architecture: architecture ? architecture : '',
      });
    });
  }, []);

  return userOSState;
};

export default useDetectOS;
